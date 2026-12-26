import { expect, test } from '@playwright/test';

// 0.10 expressions: loaded on first play, in both builds and both views.
const NEW = ['fly-left', 'fly-right', 'fly-up', 'fly-down', 'sneeze', 'puppy-eyes', 'doze', 'beat'];

for (const entry of ['/boopface.js', '/boopface-lite.js']) {
  test(`the 0.10 expressions play, report their state and return to rest in ${entry}`, async ({ page }) => {
    test.setTimeout(120000);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto('/examples/basic.html');
    const result = await page.evaluate(async ({ entry, NEW }) => {
      await import(entry);
      const out = { loadedBeforeUse: performance.getEntriesByType('resource').some(item => item.name.includes('/expressions/')) };
      for (const view of ['2d', '3d']) {
        const avatar = document.createElement('boop-face');
        avatar.setAttribute('view', view);
        avatar.setAttribute('motion', 'full');
        document.body.append(avatar);
        await new Promise(resolve => setTimeout(resolve, 300));
        const events = [];
        avatar.addEventListener('action-state', event => events.push(`${event.detail.action}:${event.detail.phase}`));
        for (const name of NEW) {
          let moved = false;
          const watch = setInterval(() => { if (avatar._headMotion.style.transform) moved = true; }, 40);
          await avatar.play(name);
          clearInterval(watch);
          out[`${view}:${name}`] = moved;
        }
        await new Promise(resolve => setTimeout(resolve, 900));
        out[`${view}:rest`] = { transform: avatar._headMotion.style.transform, lock: avatar._expressionLock, state: avatar._state };
        out[`${view}:events`] = events;
        avatar.remove();
      }
      return out;
    }, { entry, NEW });
    expect(result.loadedBeforeUse).toBe(false);
    for (const view of ['2d', '3d']) {
      for (const name of NEW) expect(result[`${view}:${name}`], `${view} ${name} moves the head`).toBe(true);
      expect(result[`${view}:rest`]).toEqual({ transform: '', lock: false, state: 'idle' });
      expect(result[`${view}:events`]).toEqual(NEW.flatMap(name => [`${name}:start`, `${name}:end`]));
    }
    expect(errors).toEqual([]);
  });
}

test('another action cuts a 0.10 expression short: it eases back first and reports cancel', async ({ page }) => {
  await page.goto('/examples/basic.html');
  const events = await page.evaluate(async () => {
    await import('/boopface.js');
    const avatar = document.createElement('boop-face');
    avatar.setAttribute('motion', 'full');
    document.body.append(avatar);
    await new Promise(resolve => setTimeout(resolve, 300));
    const events = [];
    avatar.addEventListener('action-state', event => events.push(`${event.detail.action}:${event.detail.phase}`));
    const beat = avatar.play('beat');
    await new Promise(resolve => setTimeout(resolve, 900));
    await avatar.play('success');
    await beat;
    // and the other way round: a 0.10 expression after a running wait
    avatar.startWaiting();
    await new Promise(resolve => setTimeout(resolve, 400));
    await avatar.play('sneeze');
    return events;
  });
  expect(events).toEqual(['beat:start', 'beat:cancel', 'success:start', 'success:end', 'waiting:start', 'waiting:cancel', 'sneeze:start', 'sneeze:end']);
});

test('with reduced motion the 0.10 expressions do not move', async ({ page }) => {
  await page.goto('/examples/basic.html');
  const moved = await page.evaluate(async () => {
    await import('/boopface.js');
    const avatar = document.createElement('boop-face');
    avatar.setAttribute('motion', 'reduce');
    document.body.append(avatar);
    await new Promise(resolve => setTimeout(resolve, 300));
    let moved = false;
    const watch = setInterval(() => { if (avatar._headMotion.style.transform) moved = true; }, 40);
    await avatar.play('sneeze');
    clearInterval(watch);
    return moved;
  });
  expect(moved).toBe(false);
});

test('the colourful voice look shows while the voice kit runs, from markup or setVoiceLook()', async ({ page }) => {
  const warnings = [];
  page.on('console', message => { if (message.type() === 'warning') warnings.push(message.text()); });
  await page.goto('/examples/basic.html');
  const result = await page.evaluate(async () => {
    const { VOICE_LOOKS } = await import('/boopface.js');
    const loaded = () => performance.getEntriesByType('resource').some(item => item.name.includes('/voice-look/'));
    const out = { names: [...VOICE_LOOKS], loadedBeforeUse: loaded() };
    document.body.insertAdjacentHTML('beforeend', '<boop-face id="looked" voice-look></boop-face><boop-face id="plain"></boop-face><boop-face id="odd" voice-look="rainbow"></boop-face>');
    const looked = document.getElementById('looked'), plain = document.getElementById('plain');
    plain.setVoiceLook('ocean');
    const shown = face => !!face.shadowRoot.querySelector('.vl-ring.on');
    // Until both rings show (slow machines take a while), at most 6 s.
    const bothShown = async () => { for (const end = performance.now() + 6000; performance.now() < end && !(shown(looked) && shown(plain));) await new Promise(resolve => setTimeout(resolve, 50)); return [shown(looked), shown(plain)]; };
    await new Promise(resolve => setTimeout(resolve, 300));
    out.marked = looked.getVoiceLook();
    out.odd = document.getElementById('odd').getVoiceLook();
    out.idle = [shown(looked), shown(plain)];
    for (const face of [looked, plain]) face.startListening();
    await new Promise(resolve => setTimeout(resolve, 900));
    out.listening = await bothShown();
    for (const face of [looked, plain]) face.startSpeaking();
    await new Promise(resolve => setTimeout(resolve, 700));
    out.speaking = await bothShown();
    looked.setVoiceLook(null);
    plain.reset();
    try { plain.setVoiceLook('rainbow'); out.throws = false; } catch { out.throws = true; }
    return out;
  });
  // The ring fades out over the next frames (slow machines take a while).
  await expect.poll(() => page.evaluate(() => ['looked', 'plain'].map(id => !!document.getElementById(id).shadowRoot.querySelector('.vl-ring.on'))), { timeout: 5000 }).toEqual([false, false]);
  expect(result.names).toEqual(['colorful', 'ocean', 'sunset', 'forest', 'candy', 'ice', 'gold', 'mono']);
  expect(result.loadedBeforeUse).toBe(false);
  expect(result.marked).toBe('colorful');
  expect(result.odd).toBe(null);
  expect(result.idle).toEqual([false, false]);
  expect(result.listening).toEqual([true, true]);
  expect(result.speaking).toEqual([true, true]);
  expect(result.throws).toBe(true);
  expect(warnings.some(text => text.includes('unknown voice look "rainbow"'))).toBe(true);
});
