/** What a list somebody keeps holds before they change it, for the server: the examples in `areas/content/*.txt`. */
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { format, resolveConfig } from 'prettier';
import { map } from '../map/libraries.mjs';
import { domainOf } from './areas/domain.mjs';
import { DOMAINS } from './areas/content.mjs';
import { exampleRows } from './areas/page-rows.mjs';

const FILE = 'apps/marketplace/src/server/settings/first-rows.ts';

export async function writeFirstRows(root) {
  const pages = map.areas
    .flatMap((area) => area.domains.map(({ name }) => `${area.name}/${name}`))
    // What is written by hand has no description.
    .filter((path) => DOMAINS.has(path))
    .map(domainOf)
    .flatMap(({ pages }) => pages)
    .filter(({ columns }) => columns);
  const rows = pages.map(
    (page) =>
      `${JSON.stringify(page.configName)}: ${JSON.stringify(exampleRows(page))}`,
  );
  const file = join(root, FILE);
  const code = `// Written by \`npm run generate\` from tools/generate/areas/content. Changes are overwritten.
import { Body } from '../http/schemas';

/** What a list holds until somebody changes it, by its page. */
export const FIRST_ROWS: Readonly<Record<string, readonly Body[]>> = {
  ${rows.join(',\n  ')},
};
`;
  const options = await resolveConfig(file, { editorconfig: true });
  writeFileSync(file, await format(code, { ...options, filepath: file }));
}
