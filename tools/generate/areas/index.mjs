/** Writes the libraries of the areas: what a market shows, sells and runs. */
import { existsSync, readFileSync } from 'node:fs';
import { map } from '../../map/libraries.mjs';
import { pascal } from '../names.mjs';
import { pageFiles } from './pages.mjs';
import { shellFiles } from './shells.mjs';
import { dataAccessFiles } from './stores.mjs';
import { readGeneratedWith } from './symbols.mjs';
import { testingFiles } from './testing.mjs';
import { uiFiles } from './ui.mjs';
import { widgetFiles } from './widgets.mjs';

const WRITERS = [
  // What a domain calculates is written by hand.
  [/^util$/, () => undefined],
  [/^data-access$/, dataAccessFiles],
  [/^ui$/, uiFiles],
  [/^testing$/, testingFiles],
  [/^feature-shell$/, shellFiles],
  [/^feature-/, pageFiles],
  [/^widget-/, widgetFiles],
];
const written = new Map();
let current;

/** @returns paths in `src` → code, or `undefined` when nobody taught it this one yet */
export function filesFor(library, { map, plan }) {
  current = { map, plan };
  // `npm run libraries` writes what a whole area registers.
  if (library.path.endsWith('/registration')) return undefined;
  return write(library.path);
}

function write(path) {
  if (!written.has(path)) {
    const [area, domain, kind] = path.split('/');
    // `npm run libraries` writes the one of an area.
    if (!kind) return undefined;
    // Some libraries of an area are written by hand, such as `registration`.
    const [, writer] = WRITERS.find(([pattern]) => pattern.test(kind)) ?? [
      /./,
      () => undefined,
    ];
    const name = kind.replace(/^(feature|widget)-/, '');
    written.set(path, undefined);
    written.set(
      path,
      writer({
        ...current,
        path,
        prefix: area,
        area,
        domain: `${area}/${domain}`,
        name,
        typeName: pascal(name),
      }),
    );
  }
  return written.get(path);
}

const AREAS = new RegExp(
  `^(${map.areas.map((area) => area.name).join('|')})/(?!basics/)`,
);

const root = new URL('../../../libs/', import.meta.url);
/** What somebody wrote by hand is read from the disk: nothing here replaces it. */
function isByHand(path) {
  const index = new URL(`${path}/src/index.ts`, root);
  const readme = new URL(`${path}/README.md`, root);
  return (
    existsSync(index) &&
    readFileSync(index, 'utf8').trim() !== 'export {};' &&
    !readFileSync(readme, 'utf8').includes('origin:generated')
  );
}

// A page needs to know what its store is called before anybody wrote it down.
readGeneratedWith((path) =>
  current && AREAS.test(path) && current.plan.has(path) && !isByHand(path)
    ? write(path)
    : undefined,
);
