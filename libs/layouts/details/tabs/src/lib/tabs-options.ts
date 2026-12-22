import { Options } from '@marketplace/core/configuration/util';

const FIRSTS = ['main', 'side', 'related'] as const;
const LISTS = ['top', 'beside'] as const;

export interface TabsOptions {
  readonly first: (typeof FIRSTS)[number];
  readonly list: (typeof LISTS)[number];
}

export const DEFAULTS: TabsOptions = { first: 'main', list: 'top' };

/** Configuration may hold anything: what makes no sense gets its default. */
export function readOptions({ first, list }: Options): TabsOptions {
  return {
    first: FIRSTS.find((known) => known === first) ?? DEFAULTS.first,
    list: LISTS.find((known) => known === list) ?? DEFAULTS.list,
  };
}
