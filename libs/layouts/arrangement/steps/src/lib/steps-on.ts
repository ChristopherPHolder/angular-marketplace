import { LayoutItem } from '@marketplace/core/layout/util';

/** The step before the chosen one, the step itself and the one after it. */
export type StepsHere = readonly (LayoutItem | undefined)[];

/** Leaves out what the other screen has, so nobody ends up in one of those steps. */
export function stepsOn(
  screen: LayoutItem['only'],
  items: readonly LayoutItem[],
  chosen: string | undefined,
): StepsHere {
  const here = items.filter(({ only }) => !only || only === screen);
  const index = here.findIndex(({ id }) => id === chosen);
  const current = Math.max(0, index);
  return [here[current - 1], here[current], here[current + 1]];
}
