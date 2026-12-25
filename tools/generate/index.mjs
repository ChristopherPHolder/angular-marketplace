/**
 * Writes the code of libraries that nobody wrote by hand.
 *
 *   npm run generate -- entities/ listing/details/   everything planned that starts like this
 *   npm run generate                                 again for all that were generated before
 *
 * It only touches libraries that don't exist yet or say `origin:generated` in their `index.ts`.
 * The same plan always gives the same code. The texts in it are listed in `texts/`.
 *
 * Only the tests listed in `tests.json` are written. The others repeat one of those for
 * another library, and would only find the same mistake again. A generator that gives a
 * new kind of test needs one of them on the list.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { format, resolveConfig } from 'prettier';
import { MARKER, originOf } from '../libraries/origin.mjs';
import { map, planLibraries } from '../map/libraries.mjs';
import { writeFirstRows } from './first-rows.mjs';
import { writeTexts } from './texts.mjs';

const root = fileURLToPath(new URL('../..', import.meta.url));
const wanted = process.argv.slice(2);
const plan = planLibraries();
const options = await resolveConfig(join(root, 'libs/x.ts'), {
  editorconfig: true,
});

/** Each kind has a module with `filesFor(library, { map, plan })`: paths in `src` → code. */
const KINDS = [
  [/^fields\//, './fields/index.mjs'],
  [/^entities\//, './entities/index.mjs'],
  [/^sources\//, './sources/index.mjs'],
  [/^records\//, './records/index.mjs'],
  [/^/, './areas/index.mjs'],
];

const testsToWrite = new Set(
  JSON.parse(readFileSync(new URL('tests.json', import.meta.url), 'utf8')),
);

let written = 0;
let leftOut = 0;
const touched = new Set();
const skipped = [];
for (const library of plan.values()) {
  const asked = wanted.some((start) => `${library.path}/`.startsWith(start));
  // Others may be halfway through a library of theirs.
  if (wanted.length && !asked) continue;
  // `npm run libraries` writes what an area registers.
  if (library.type === 'registration') continue;
  const folder = join(root, 'libs', library.path);
  const state = originOf(library.path);
  if (state === 'handwritten' || !(asked || state === 'generated')) continue;

  const [, module] = KINDS.find(([pattern]) => pattern.test(library.path));
  const { filesFor } = await import(module);
  const files = await filesFor(library, { map, plan });
  if (!files) {
    skipped.push(library.path);
    continue;
  }
  rmSync(join(folder, 'src'), { recursive: true, force: true });
  for (const [name, code] of Object.entries(files)) {
    if (
      name.endsWith('.spec.ts') &&
      !testsToWrite.has(`${library.path}/${name}`)
    ) {
      leftOut++;
      continue;
    }
    const file = join(folder, 'src', name);
    mkdirSync(dirname(file), { recursive: true });
    const marked = name === 'index.ts' ? `${MARKER}${code}` : code;
    writeFileSync(file, await tidy(file, marked));
  }
  written++;
  touched.add(library.path.split('/')[0]);
}

if (skipped.length) console.log(`No generator yet for ${skipped.join(', ')}`);
console.log(
  `${written} libraries generated, without ${leftOut} tests that repeat others`,
);
// The map can already plan a page that nobody has described yet.
await writeFirstRows(root).catch(({ message }) =>
  console.warn(`The first rows of lists stay as they are: ${message}`),
);
await import('../libraries/sync.mjs');
// After the registrations, which hold the texts of presets. What a source says is
// data, not something to translate.
writeTexts([...touched].filter((folder) => folder !== 'sources'));

async function tidy(file, code) {
  try {
    return await format(code, {
      ...options,
      filepath: file,
      ...(file.endsWith('.html') ? { parser: 'angular' } : {}),
    });
  } catch (error) {
    throw new Error(`${file}: ${error.message}\n${code}`);
  }
}
