import { NavigationItem } from '@marketplace/core/configuration/util';

export interface NavigationSituation {
  readonly isOn: (module: string) => boolean;
  readonly can: (permission: string) => boolean;
}

/** The links that lead somewhere: its module is on, and this person may open it. */
export function visibleItems(
  items: readonly NavigationItem[],
  { isOn, can }: NavigationSituation,
): readonly NavigationItem[] {
  return items.filter(
    ({ module, permission }) =>
      (!module || isOn(module)) && (!permission || can(permission)),
  );
}
