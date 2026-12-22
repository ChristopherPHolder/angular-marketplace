/**
 * Writes the libraries in `sources/`.
 *
 * - `code/<source>/<library>/` holds code that is the same every time, as `.ts.txt`
 * - `demo-entities.mjs` says what is special about each kind of thing in the demo
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { demoEntityFiles } from './demo.mjs';
import { kitAttributesFile } from './kit-attributes.mjs';
import { peopleFile } from './people.mjs';

export async function filesFor({ path }, { map }) {
  const [, source, thing] = path.split('/');
  const files = written(source, thing);
  if (path === 'sources/demo/connection') {
    files['lib/kit-attributes.ts'] = await kitAttributesFile(map);
  }
  if (path === 'sources/demo/authentication') {
    files['lib/demo-people.ts'] = peopleFile(map);
  }
  const isEntity = map.entities.some(({ name }) => name === thing);
  if (source === 'demo' && isEntity) Object.assign(files, demoEntityFiles(thing));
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
