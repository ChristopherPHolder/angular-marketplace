/** Which views of an entity there are to show it with. */
import { planLibraries } from '../../map/libraries.mjs';

let plan;

/** The wanted view, or the card everything has when it wasn't planned. */
export function viewOf(entity, wanted) {
  plan ??= planLibraries();
  const views = plan.get(`entities/${entity}/ui`)?.components ?? [];
  return views.some((view) => view.replaceAll(' ', '-') === wanted)
    ? wanted
    : 'card';
}
