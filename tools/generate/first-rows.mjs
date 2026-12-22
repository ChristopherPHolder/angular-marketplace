/** What a list somebody keeps holds before they change it, for the server: the examples in `areas/content/*.txt`. */
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { format, resolveConfig } from 'prettier';
import { map } from '../map/libraries.mjs';
import { slug } from './names.mjs';
import { DOMAINS } from './areas/content.mjs';
import { exampleRows } from './areas/page-rows.mjs';

const FILE = 'apps/marketplace/src/server/settings/first-rows.ts';

export async function writeFirstRows(root) {
  const rows = map.areas
    .flatMap((area) =>
      area.domains.map((domain) => [`${area.name}/${domain.name}`, domain]),
    )
    .flatMap(([path, { pages }]) =>
      pages.map((page) => [
        `${path}/${slug(page)}`,
        // What is written by hand has no description.
        DOMAINS.get(path)?.pages.get(slug(page)),
      ]),
    )
    .filter(([, page]) => page?.columns)
    .map(([name, page]) => `'${name}': ${JSON.stringify(exampleRows(page))}`);
  const file = join(root, FILE);
  const code = `// Written by \`npm run generate\` from tools/generate/areas/content. Changes are overwritten.
import { Body } from '@marketplace/server/http';

/** What a list holds until somebody changes it, by its page. */
export const FIRST_ROWS: Readonly<Record<string, readonly Body[]>> = {
  ${rows.join(',\n  ')},
};
`;
  const options = await resolveConfig(file, { editorconfig: true });
  writeFileSync(file, await format(code, { ...options, filepath: file }));
}
