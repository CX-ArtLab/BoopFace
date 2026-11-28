import { mkdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// The Studio and the Embedded Studio live only on boopface.com. The old GitHub
// Pages addresses stay as short pages that forward visitors there, with the
// address's own settings (?lang=…, #skins …) kept.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = path.join(root, '.pages-site');
if (path.dirname(output) !== root || path.basename(output) !== '.pages-site') throw new Error('Invalid Pages output directory');

export const redirects = {
  'index.html': ['https://boopface.com/demo/', ''],
  '404.html': ['https://boopface.com/demo/', ''],
  'skins.html': ['https://boopface.com/demo/', '#skins'],
  'agent.html': ['https://boopface.com/demo/', '#agent'],
  'materials/index.html': ['https://boopface.com/demo/', '#skins'],
  'hardware/index.html': ['https://boopface.com/hardware/', ''],
};

function page(target, hash) {
  const fallback = target + hash;
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>BoopFace</title>
<link rel="canonical" href="${target}">
<meta http-equiv="refresh" content="0;url=${fallback}">
<script>location.replace(${JSON.stringify(target)} + location.search + (location.hash || ${JSON.stringify(hash)}));</script>
</head><body style="font:16px system-ui;padding:2rem">
<p>BoopFace has moved to <a href="${fallback}">${target.replace('https://', '')}</a>.</p>
</body></html>
`;
}

await rm(output, {recursive:true, force:true});
for (const [file, [target, hash]] of Object.entries(redirects)) {
  const destination = path.join(output, file);
  await mkdir(path.dirname(destination), {recursive:true});
  await writeFile(destination, page(target, hash));
}
console.log(`GitHub Pages redirects built at ${output} (${Object.keys(redirects).length} pages)`);
