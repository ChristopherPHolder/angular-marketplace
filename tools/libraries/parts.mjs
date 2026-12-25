/**
 * Which parts there are, read from the folders in `libs/`: whatever has a
 * `src/index.ts`. Where it stands and what it is called say what it is.
 */
import { globSync } from 'node:fs';
import { map } from '../map/plan.mjs';

/** One library each, with everything in them. */
const WHOLE = [
  'design-system',
  'fields',
  'interactions',
  'layouts',
  'server',
  'shell',
  'toolkit',
];
/** One library for each folder in them, such as `core/api`. */
const PER_FOLDER = ['core', 'entities', 'sources'];

const LAYERS = {
  'design-system': 'design-system',
  entities: 'entities',
  server: 'server',
  shell: 'shell',
  sources: 'sources',
  toolkit: 'toolkit',
  ...Object.fromEntries(
    ['core', 'fields', 'interactions', 'layouts'].map((name) => [name, 'core']),
  ),
};

/**
 * The library that a path is a part of. An area is one library, and one per
 * domain when it is too large for that: `"split": true` in the plan.
 * docs/decisions/0028-one-library-per-area.md
 */
export function packageOf(path) {
  const [folder, inside] = path.split('/');
  if (WHOLE.includes(folder)) return folder;
  if (PER_FOLDER.includes(folder)) return `${folder}/${inside}`;
  const area = map.areas.find(({ name }) => name === folder);
  if (!area) throw new Error(`The map doesn't know the folder ${folder}`);
  return area.split ? `${folder}/${inside}` : folder;
}

/** What a part is, going by its path. */
function typeOf(path) {
  const [folder, name] = path.split('/');
  const last = path.split('/').at(-1);
  if (last === 'registration' || last === 'testing') return last;
  switch (folder) {
    case 'toolkit':
      return 'util';
    case 'design-system':
    case 'fields':
    case 'layouts':
    case 'interactions':
      return 'ui';
    case 'server':
    case 'sources':
      return 'server';
    case 'shell':
      return map.shell.find((one) => one.name === name)?.type;
    default:
      if (last === 'feature-shell') return 'shell';
      if (last === 'model') return 'util';
      return /^(feature|widget)-/.exec(last)?.[1] ?? last;
  }
}

/** Every part by its path, such as `listing/reviews/ui`. */
export function findParts(root) {
  return new Map(
    globSync('libs/**/src/index.ts', {
      cwd: root,
      exclude: ['**/node_modules'],
    })
      .map((index) => index.slice('libs/'.length, -'/src/index.ts'.length))
      .sort()
      .map((path) => [
        path,
        {
          path,
          layer: LAYERS[path.split('/')[0]] ?? 'area',
          type: typeOf(path),
        },
      ]),
  );
}
