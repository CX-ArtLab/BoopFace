import assert from 'node:assert/strict';
import test from 'node:test';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';

// Next.js and Remix render components on the server first: the wrapper must
// import and render there without touching the browser-only avatar code.
test('boopface/react renders on the server', async () => {
  const { BoopFace, connectAgent } = await import('boopface/react');
  assert.equal(typeof connectAgent, 'function');
  const html = renderToString(createElement(BoopFace, { size: 120, skin: '301', className: 'mine' }));
  assert.match(html, /^<boop-face class="mine"><\/boop-face>$/);
});
