/** Writes the libraries of one entity, from its description in `../entities.mjs`. */
import { ENTITIES, entityOf } from '../entities.mjs';
import { contractFiles, dataAccessFiles, testingFiles } from './data.mjs';
import { modelFiles } from './model.mjs';
import { uiFiles } from './ui.mjs';

const WRITERS = {
  model: modelFiles,
  contract: contractFiles,
  'data-access': dataAccessFiles,
  testing: testingFiles,
  ui: uiFiles,
};

export function filesFor({ path, components }, { map }) {
  const [, name, library] = path.split('/');
  // Planned, but nobody has described it yet.
  if (!ENTITIES[name]) return undefined;
  const plan = map.entities.find((one) => one.name === name);
  return WRITERS[library]?.(entityOf(name), { plan, views: components });
}
