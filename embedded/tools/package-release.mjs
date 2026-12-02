// Produce an Arduino-importable library ZIP without the Web component or tools.
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const library = path.join(root, 'lib/BoopFace');
const properties = await readFile(path.join(library, 'library.properties'), 'utf8');
const version = properties.match(/^version=(.+)$/m)?.[1].trim();
if (!/^\d+\.\d+\.\d+$/.test(version || '')) throw new Error('Invalid embedded version');
const tag = process.argv[2];
if (tag !== `embedded-v${version}`) throw new Error(`Expected tag embedded-v${version}, received ${tag}`);
const manifest = JSON.parse(await readFile(path.join(library, 'library.json'), 'utf8'));
const header = await readFile(path.join(library, 'src/BoopFace.h'), 'utf8');
if (manifest.version !== version || !header.includes(`version() { return "${version}"; }`)) {
  throw new Error('Embedded manifest and runtime versions must agree');
}
const output = path.resolve(process.argv[3] || `BoopFace-Embedded-${version}.zip`);
const work = await mkdtemp(path.join(tmpdir(), 'boopface-library-'));
try {
  const destination = path.join(work, 'BoopFace');
  await mkdir(destination);
  for (const file of ['library.properties', 'library.json', 'src', 'examples']) {
    await cp(path.join(library, file), path.join(destination, file), {recursive: true});
  }
  await cp(path.join(root, '../LICENSE'), path.join(destination, 'LICENSE'));
  await cp(path.join(root, 'CHANGELOG.md'), path.join(destination, 'CHANGELOG.md'));
  const readme = await readFile(path.join(root, 'tools/arduino-readme.md'), 'utf8');
  await writeFile(path.join(destination, 'README.md'), readme.replaceAll('{{VERSION}}', version));
  execFileSync('python3', ['-c', `
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
import sys
root=Path(sys.argv[1])
with ZipFile(sys.argv[2], 'w', ZIP_DEFLATED) as archive:
    for file in sorted(root.rglob('*')):
        if file.is_file(): archive.write(file, file.relative_to(root))
`, work, output]);
  console.log(output);
} finally {
  await rm(work, {recursive: true, force: true});
}
