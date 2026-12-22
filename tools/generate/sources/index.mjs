/**
 * Writes the libraries in `sources/`.
 *
 * - `code/<source>/<library>/` holds code that is the same every time, as `.ts.txt`
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { kitAttributesFile } from './kit-attributes.mjs';

export async function filesFor({ path }, { map }) {
  const [, source, thing] = path.split('/');
  const files = written(source, thing);
  if (path === 'sources/demo/connection') {
    files['lib/kit-attributes.ts'] = await kitAttributesFile(map);
  }
  return Object.keys(files).length ? files : undefined;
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
