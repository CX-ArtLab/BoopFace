// Shrinks the JavaScript that npm ships, file by file (2026-12-12, 0.10.1).
//
// Only two things change inside each file: spaces, line breaks and comments go,
// and names used only inside a function get shorter. Nothing else is touched on
// purpose, because that is where shrinking can break things:
//   - every file stays where it is, with the same name and the same imports
//     (skins, head shapes and expressions that load when first used keep
//     loading the same files);
//   - exported names, methods, properties and attributes keep their names
//     (play(), setSkin(), _state, data-* ...);
//   - no syntax is rewritten (no minify-syntax, no bundling, no target change).
// Each file gets a source map with the original source inside, so browser dev
// tools show the readable code.
//
//   node scripts/minify.mjs --in-place   shrink the files of this checkout (CI only: it overwrites them)
//   node scripts/minify.mjs --verify     fail unless every shipped file is shrunk and has its map
import { readFile, readdir, writeFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MARK = '//# sourceMappingURL=';

async function shippedFiles() {
  const files = ['boopface.js', 'boopface-lite.js', 'react.js'];
  const walk = async dir => {
    for (const entry of await readdir(path.join(root, dir), { withFileTypes: true })) {
      const rel = path.posix.join(dir, entry.name);
      if (entry.isDirectory()) await walk(rel);
      else if (entry.name.endsWith('.js')) files.push(rel);
    }
  };
  await walk('src');
  return files;
}

const mode = process.argv[2];
const files = await shippedFiles();

if (mode === '--verify') {
  const missing = [];
  for (const file of files) {
    const code = await readFile(path.join(root, file), 'utf8');
    const map = `${path.posix.basename(file)}.map`;
    if (!code.trimEnd().endsWith(`${MARK}${map}`)) { missing.push(file); continue; }
    try { await access(path.join(root, `${file}.map`)); } catch { missing.push(`${file}.map`); }
  }
  if (missing.length) {
    console.error(`Not shrunk for publishing (run it through the release workflow): ${missing.join(', ')}`);
    process.exit(1);
  }
  console.log(`All ${files.length} shipped files are shrunk and have source maps.`);
} else if (mode === '--in-place') {
  const { transform } = await import('esbuild');
  let before = 0, after = 0;
  for (const file of files) {
    const full = path.join(root, file);
    const source = await readFile(full, 'utf8');
    if (source.includes(MARK)) throw new Error(`${file} is already shrunk`);
    const name = path.posix.basename(file);
    const result = await transform(source, {
      loader: 'js',
      format: 'esm',
      minifyWhitespace: true,
      minifyIdentifiers: true,
      minifySyntax: false,
      charset: 'utf8',
      legalComments: 'inline',
      sourcemap: 'external',
      sourcesContent: true,
      sourcefile: name,
    });
    const code = `${result.code.trimEnd()}\n${MARK}${name}.map\n`;
    await writeFile(full, code);
    await writeFile(`${full}.map`, result.map);
    before += Buffer.byteLength(source);
    after += Buffer.byteLength(code);
  }
  console.log(`Shrunk ${files.length} files: ${before} -> ${after} bytes.`);
} else {
  console.error('Use --in-place (CI release copies only) or --verify.');
  process.exit(2);
}
