import { expect, test } from '@playwright/test';
import { build } from 'esbuild';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');

// A small React 19 app bundled the way a Vite or Next.js app would bundle it.
// The avatar's own files stay on the test server, so the shipped (and, in CI,
// shrunk) files are the ones under test.
const APP = `
  import { StrictMode, useRef, useState } from 'react';
  import { createRoot } from 'react-dom/client';
  import { flushSync } from 'react-dom';
  import { BoopFace, connectAgent } from 'boopface/react';

  const log = window.log = { ready: 0, faceStates: [], actions: [] };
  let setProps;
  function App() {
    const ref = useRef(null);
    const [props, set] = useState({ size: 120, skin: '301', headShape: 'cat', idleGaze: false });
    setProps = set;
    window.avatarRef = ref;
    return <BoopFace ref={ref} {...props} className="mine" id="face" data-x="1"
      onReady={avatar => { log.ready++; log.readyIsRef = avatar === ref.current; window.agent = connectAgent(avatar); }}
      onFaceState={event => log.faceStates.push(event.detail.state)}
      onActionState={event => log.actions.push(event.detail.action + ':' + event.detail.phase)} />;
  }
  window.update = next => flushSync(() => setProps(next));
  createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>);
`;

async function bundle() {
  const result = await build({
    stdin: { contents: APP, loader: 'jsx', resolveDir: root },
    bundle: true, format: 'esm', write: false, jsx: 'automatic',
    define: { 'process.env.NODE_ENV': '"development"' },
    logLevel: 'silent',
    plugins: [{
      name: 'avatar-from-server',
      setup(b) {
        b.onResolve({ filter: /^\.\/(boopface\.js|src\/boopface-agent\.js)$/ }, args => ({ path: `/${args.path.slice(2)}`, external: true }));
      },
    }],
  });
  return result.outputFiles[0].text;
}

test('boopface/react: props, events, ref and onReady in a React 19 app', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  const code = await bundle();
  await page.route('**/react-test.html', route => route.fulfill({ contentType: 'text/html',
    body: '<!doctype html><title>react</title><div id="root"></div><script type="module" src="/react-test-app.js"></script>' }));
  await page.route('**/react-test-app.js', route => route.fulfill({ contentType: 'text/javascript', body: code }));
  await page.goto('/react-test.html');
  await page.waitForFunction(() => window.log?.ready === 1);

  const first = await page.evaluate(() => {
    const face = document.getElementById('face');
    return {
      defined: face instanceof customElements.get('boop-face'),
      readyIsRef: window.log.readyIsRef,
      className: face.className, data: face.dataset.x,
      size: face.getAttribute('size'), skin: face.getSkin(), shape: face.getHeadShape(),
      idleGaze: face.getAttribute('idle-gaze'),
    };
  });
  expect(first).toEqual({ defined: true, readyIsRef: true, className: 'mine', data: '1', size: '120', skin: '301', shape: 'cat', idleGaze: 'false' });

  // A prop change reaches the avatar; props that did not change leave the
  // avatar alone, so a skin set through the ref survives a render.
  const second = await page.evaluate(async () => {
    const face = window.avatarRef.current;
    face.setSkin('102');
    window.update(p => ({ ...p, headShape: 'ghost', size: 90 }));
    await new Promise(resolve => setTimeout(resolve, 300));
    const afterRender = { skin: face.getSkin(), shape: face.getHeadShape(), size: face.getAttribute('size') };
    window.update(p => ({ ...p, skin: undefined, headShape: undefined }));
    await new Promise(resolve => setTimeout(resolve, 300));
    return { afterRender, cleared: { skin: face.getAttribute('skin'), shape: face.getAttribute('head-shape') } };
  });
  expect(second).toEqual({ afterRender: { skin: '102', shape: 'ghost', size: '90' }, cleared: { skin: null, shape: null } });

  // Events arrive through the React props; connectAgent drives the face.
  await page.evaluate(async () => {
    window.agent.handle('thinking');
    await new Promise(resolve => setTimeout(resolve, 200));
    window.avatarRef.current.play('wink');
  });
  await page.waitForFunction(() => window.log.actions.some(entry => entry.startsWith('wink:')));
  const events = await page.evaluate(() => ({ waiting: window.log.faceStates.includes('waiting'), ready: window.log.ready }));
  expect(events).toEqual({ waiting: true, ready: 1 });
  expect(errors).toEqual([]);
});
