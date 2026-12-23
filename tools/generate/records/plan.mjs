/** Writes the records area into the plan: `node tools/generate/records/plan.mjs`. */
import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { ENTITIES, entityOf } from '../entities.mjs';
import { slug } from '../names.mjs';
import { GROUPS } from './groups.mjs';

const at = (path) => new URL(`../../map/${path}`, import.meta.url);
const map = JSON.parse(readFileSync(at('map.json'), 'utf8'));
const kinds = JSON.parse(readFileSync(at('page-kinds.json'), 'utf8'));

const listed = Object.values(GROUPS).flatMap(([, names]) => names.split(' '));
const missing = map.entities.filter(
  ({ name, labelOnly }) =>
    !labelOnly && ENTITIES[name] && !listed.includes(name),
);
if (missing.length)
  throw new Error(`In no group: ${missing.map(({ name }) => name)}`);

const domains = Object.entries(GROUPS).map(([name, [, names]]) => {
  const entities = names.split(' ');
  const pages = entities.flatMap((one) => {
    const list = entityOf(one).plural.replaceAll('-', ' ');
    const record = `${one.replaceAll('-', ' ')} record`;
    kinds[`records/${name}/${slug(list)}`] = 'list';
    kinds[`records/${name}/${slug(record)}`] = 'detail';
    return [list, record];
  });
  return {
    ...{ name, pages, sharesPages: true, widgets: [], uses: [], entities },
    asks: false,
  };
});
/** For any page of any area: these show whatever kind of record they are told to. */
const explorer = {
  ...{ name: 'explorer', pages: [], uses: [], entities: [], asks: false },
  widgets: ['record list', 'record breakdown'],
};
const area = {
  name: 'records',
  purpose: 'Look up any record of the market',
  core: [],
  records: true,
  domains: [...domains, explorer],
  access: 'permission',
  group: 'market',
  alwaysOn: true,
};
map.areas = [...map.areas.filter(({ name }) => name !== 'records'), area];
for (const [file, data] of [
  ['map.json', map],
  ['page-kinds.json', kinds],
]) {
  writeFileSync(at(file), `${JSON.stringify(data, null, 2)}\n`);
  execSync(`npx prettier --write ${at(file).pathname}`);
}
