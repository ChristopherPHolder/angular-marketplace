/**
 * Writes the libraries in `sources/`.
 *
 * - `code/<source>/<library>/` holds code that is the same every time, as `.ts.txt`
 * - `demo-entities.mjs` says what is special about each kind of thing in the demo
 * - `outside/` describes the other systems: how they are asked, and what they call things
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { demoEntityFiles } from './demo.mjs';
import { kitAttributesFile } from './kit-attributes.mjs';
import { peopleFile } from './people.mjs';
import { outsideFiles } from './outside.mjs';

export async function filesFor({ path }, { map }) {
  const [, source, thing] = path.split('/');
  const files = written(source, thing);
  if (path === 'sources/made-up/world') {
    files['lib/kit-attributes.ts'] = await kitAttributesFile(map);
  }
  if (path === 'sources/demo/authentication') {
    files['lib/demo-people.ts'] = peopleFile(map);
  }
  const isEntity = map.entities.some(({ name }) => name === thing);
  if (source === 'demo') {
    if (isEntity) Object.assign(files, demoEntityFiles(thing));
  } else if (source !== 'made-up') {
    Object.assign(files, await outsideFiles(source, thing, { map }));
  }
  // The rest of the generator skips what nobody can write yet.
  return files['index.ts'] ? files : undefined;
}

/** The code somebody wrote down for this library, if any. */
function written(source, thing) {
  const folder = fileURLToPath(new URL(`./code/${source}/${thing}`, import.meta.url));
  if (!existsSync(folder)) return {};
  return Object.fromEntries(
    readdirSync(folder).map((file) => {
      const name = file.replace(/\.txt$/, '');
      return [name === 'index.ts' ? name : `lib/${name}`, readFileSync(`${folder}/${file}`, 'utf8')];
    }),
  );
}
