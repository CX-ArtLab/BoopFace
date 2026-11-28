import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { execFileSync } from 'node:child_process';

const root = path.resolve(import.meta.dirname, '..');
const output = path.join(root, '.pages-site');
execFileSync(process.execPath, ['scripts/build-pages.mjs'], {cwd:root});
function files(dir, prefix = '') {
  return readdirSync(dir, {withFileTypes:true}).flatMap(item => {
    const relative = prefix + item.name;
    return item.isDirectory() ? files(path.join(dir, item.name), relative + '/') : [relative];
  });
}

test('GitHub Pages holds only redirects to boopface.com, no Studio code', () => {
  assert.deepEqual(files(output).sort(), ['404.html', 'agent.html', 'hardware/index.html', 'index.html', 'materials/index.html', 'skins.html']);
  for (const file of files(output)) {
    const html = readFileSync(path.join(output, file), 'utf8');
    assert.match(html, /location\.replace\("https:\/\/boopface\.com\/(demo|hardware)\/" \+ location\.search/, file);
    assert.doesNotMatch(html, /<script[^>]+src=|import /, file);
  }
});

test('old addresses land on the matching Studio tab', () => {
  assert.match(readFileSync(path.join(output, 'skins.html'), 'utf8'), /url=https:\/\/boopface\.com\/demo\/#skins/);
  assert.match(readFileSync(path.join(output, 'agent.html'), 'utf8'), /url=https:\/\/boopface\.com\/demo\/#agent/);
  assert.match(readFileSync(path.join(output, 'materials/index.html'), 'utf8'), /url=https:\/\/boopface\.com\/demo\/#skins/);
  assert.match(readFileSync(path.join(output, 'hardware/index.html'), 'utf8'), /url=https:\/\/boopface\.com\/hardware\//);
});
