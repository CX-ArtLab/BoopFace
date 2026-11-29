import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';

// Fixes from the 2026-11-28 audit (items 17–23), each checked on the real component.
test.beforeEach(async ({ page }) => {
  await page.route('**/agent-test.html', route => route.fulfill({
    contentType: 'text/html',
    body: '<!doctype html><title>audit</title><boop-face id="avatar" motion="full"></boop-face>',
  }));
});

const open = async page => {
  await page.goto('/agent-test.html');
  await page.evaluate(async () => {
    window.boop = await import('/boopface.js');
    await customElements.whenDefined('boop-face');
  });
};

test('connectAgent accepts every public action and still rejects unknown ones (17)', async ({ page }) => {
  await open(page);
  // Every non-deprecated name of BoopFaceAction in index.d.ts.
  const types = readFileSync(new URL('../index.d.ts', import.meta.url), 'utf8');
  const block = types.slice(types.indexOf('export type BoopFaceAction ='), types.indexOf('| BoopFaceDeprecatedAction;'));
  const names = [...block.matchAll(/\| '([a-z-]+)'/g)].map(match => match[1]);
  expect(names.length).toBeGreaterThan(30);
  const result = await page.evaluate(names => {
    const failed = [];
    for (const action of names) {
      try { window.boop.connectAgent('#avatar', { actions: { done: action } }); } catch (error) { failed.push(`${action}: ${error.message}`); }
    }
    let unknown = '';
    try { window.boop.connectAgent('#avatar', { actions: { done: 'party' } }); } catch (error) { unknown = error.message; }
    return { failed, unknown };
  }, names);
  expect(result.failed).toEqual([]);
  expect(result.unknown).toContain('unknown action "party"');
});

test('an older stream that ends does not finish a newer one (18)', async ({ page }) => {
  await open(page);
  const result = await page.evaluate(async () => {
    const agent = window.boop.connectAgent('#avatar');
    const gate = () => { let open; const promise = new Promise(resolve => { open = resolve; }); return { promise, open }; };
    const endA = gate();
    const endB = gate();
    async function* streamA() { yield { type: 'response.created' }; await endA.promise; }
    async function* streamB() { yield { type: 'response.output_text.delta', delta: 'hi' }; await endB.promise; }
    const drain = async source => { const items = []; for await (const item of agent.track(source)) items.push(item); return items; };
    const runA = drain(streamA());
    await new Promise(resolve => setTimeout(resolve, 50));
    const runB = drain(streamB());
    await new Promise(resolve => setTimeout(resolve, 50));
    const beforeEnd = agent.state;
    endA.open();
    const itemsA = await runA;
    const afterA = agent.state;
    endB.open();
    await runB;
    return { beforeEnd, afterA, itemsA: itemsA.length, afterB: agent.state };
  });
  expect(result).toEqual({ beforeEnd: 'replying', afterA: 'replying', itemsA: 1, afterB: 'done' });
});

test('the same audio element connects again after a disconnect (19) and idle runs no meter loop (20)', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'Web Audio element routing is checked in Chromium');
  await open(page);
  const result = await page.evaluate(async () => {
    const media = document.createElement('audio');
    document.body.append(media);
    const agent = window.boop.connectAgent('#avatar');
    const first = agent.connectAudio({ output: media });
    first();
    let again = 'ok';
    let second;
    try { second = agent.connectAudio({ output: media }); } catch (error) { again = error.name; }
    // Count the meter's frame requests while idle, then while speaking.
    const original = window.requestAnimationFrame;
    let calls = 0;
    const counted = callback => { calls++; return original.call(window, callback); };
    window.requestAnimationFrame = counted;
    const disconnect = agent.connectAudio({ output: media });
    await new Promise(resolve => setTimeout(resolve, 400));
    const idleCalls = calls;
    calls = 0;
    agent.handle('speaking');
    await new Promise(resolve => setTimeout(resolve, 400));
    const speakingCalls = calls;
    window.requestAnimationFrame = original;
    disconnect();
    second?.();
    return { again, idleCalls, speakingCalls };
  });
  expect(result.again).toBe('ok');
  // The avatar's own animation frames are counted too; the meter adds about one per frame while speaking.
  expect(result.speakingCalls).toBeGreaterThan(result.idleCalls + 5);
});

test('an invalid waiting variant leaves the sleep timer running (21)', async ({ page }) => {
  await open(page);
  const result = await page.evaluate(async () => {
    const avatar = document.querySelector('#avatar');
    // Leave the avatar alone first, so its sleep timer is the only thing that
    // will wake it: nothing else re-arms the timer after a bad call.
    avatar.setAttribute('auto-sleep', '2500');
    avatar.noteActivity(false);
    await new Promise(resolve => setTimeout(resolve, 1500));
    if (!avatar._runtimeAutoSleepTimer) return { error: 'timer never set' };
    let error = '';
    try { await avatar.startWaiting({ variant: 'nope' }); } catch (caught) { error = caught.message; }
    const timer = Boolean(avatar._runtimeAutoSleepTimer);
    const start = performance.now();
    const drowsy = () => avatar._sleeping || avatar._state === 'sleepy' || avatar._state === 'sleep';
    while (!drowsy() && performance.now() - start < 4000) await new Promise(resolve => setTimeout(resolve, 50));
    return { error, timer, sleeping: drowsy() };
  });
  expect(result.error).toContain('Unknown waiting variant');
  expect(result).toMatchObject({ timer: true, sleeping: true });
});

test('a skin painter that failed to download loads on the next try (22)', async ({ page }) => {
  let fail = true;
  let requests = 0;
  await page.route('**/src/skins/native.js', route => {
    requests++;
    return fail ? route.abort() : route.continue();
  });
  await open(page);
  const first = await page.evaluate(async () => {
    try { await window.boop.loadSkins(); return 'loaded'; } catch { return 'failed'; }
  });
  // Idle frames must not keep retrying a failed skin.
  await page.evaluate(() => document.querySelector('#avatar').setSkin('101'));
  await page.waitForTimeout(600);
  const idleRequests = requests;
  await page.waitForTimeout(600);
  expect(first).toBe('failed');
  expect(requests).toBe(idleRequests);
  fail = false;
  const second = await page.evaluate(async () => {
    try { await window.boop.loadSkins(); } catch { return 'failed'; }
    await new Promise(resolve => setTimeout(resolve, 200));
    return document.querySelector('#avatar')._skinShown;
  });
  expect(second).toBe('101');
});

test('a failed extension registration registers nothing (23)', async ({ page }) => {
  await open(page);
  const result = await page.evaluate(async () => {
    const { registerAvatarExtension } = await import('/src/boopface-extension-host.js');
    const noop = () => {};
    registerAvatarExtension({ name: 'audit-base', actions: { 'audit-taken': noop } });
    let error = '';
    try { registerAvatarExtension({ name: 'audit-ext', actions: { 'audit-one': noop, 'audit-taken': noop } }); } catch (caught) { error = caught.message; }
    let retry = 'ok';
    try { registerAvatarExtension({ name: 'audit-ext', actions: { 'audit-one': noop } }); } catch (caught) { retry = caught.message; }
    return { error, retry };
  });
  expect(result.error).toContain('already registered: audit-taken');
  expect(result.retry).toBe('ok');
});
