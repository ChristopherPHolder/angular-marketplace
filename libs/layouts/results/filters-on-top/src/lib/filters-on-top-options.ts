import { Options } from '@marketplace/core/configuration/util';

const START_WITH_CHOICES = ['list', 'map'] as const;

export interface FiltersOnTopOptions {
  /** The list is there either way, below the map. */
  readonly startWith: (typeof START_WITH_CHOICES)[number];
  readonly stickyFilters: boolean;
}

export const DEFAULTS: FiltersOnTopOptions = {
  startWith: 'list',
  stickyFilters: true,
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readOptions({
  startWith,
  stickyFilters,
}: Options): FiltersOnTopOptions {
  return {
    startWith:
      START_WITH_CHOICES.find((known) => known === startWith) ??
      DEFAULTS.startWith,
    stickyFilters:
      typeof stickyFilters === 'boolean'
        ? stickyFilters
        : DEFAULTS.stickyFilters,
  };
}
