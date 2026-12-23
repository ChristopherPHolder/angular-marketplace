/**
 * Marks the widgets that are `records/explorer/record-list` or `record-breakdown`
 * with other options, so nobody writes code for them: `"presets"` of a domain.
 *
 *   node tools/generate/records/presets.mjs
 *
 * A widget the demo markets show keeps its own code. The server draws it together
 * with the page, while a preset starts again in the browser.
 */
import { execSync } from 'node:child_process';
import { existsSync, globSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { presetOf } from '../areas/widgets.mjs';
import { slug } from '../names.mjs';

const root = fileURLToPath(new URL('../../..', import.meta.url));
const file = `${root}tools/map/map.json`;
const map = JSON.parse(readFileSync(file, 'utf8'));

/** Where the pages of the demo and what every market starts with say what is on them. */
const pages = globSync(
  [
    'apps/marketplace/src/**/*.ts',
    'libs/{server,shell}/**/*.ts',
    'libs/sources/demo/**/*.ts',
    'libs/core/configuration/**/*.ts',
    'libs/*/*/feature-shell/**/*.ts',
    'libs/*/parts/**/*.ts',
  ],
  { cwd: root, exclude: ['**/registry/**', '**/node_modules'] },
)
  .map((path) => readFileSync(`${root}${path}`, 'utf8'))
  .join('');
const isPlaced = (name) => new RegExp(`['"\`]${name}['"\`]`).test(pages);

/** Somebody may have changed the code since. */
const isByHand = (path) => {
  const readme = `${root}libs/${path}/README.md`;
  return (
    existsSync(readme) &&
    !readFileSync(readme, 'utf8').includes('origin:generated')
  );
};

let count = 0;
for (const area of map.areas) {
  for (const domain of area.domains) {
    const presets = domain.widgets.filter((widget) => {
      const at = `${area.name}/${domain.name}`;
      return (
        !isPlaced(`${at}/${slug(widget)}`) &&
        !isByHand(`${at}/widget-${slug(widget)}`) &&
        !isByHand(`${at}/data-access`) &&
        presetOf(area.name, domain.name, widget)
      );
    });
    count += presets.length;
    if (presets.length) domain.presets = presets;
    else delete domain.presets;
  }
}
writeFileSync(file, `${JSON.stringify(map, null, 2)}\n`);
execSync(`npx prettier --write ${file}`);
console.log(`${count} presets`);
