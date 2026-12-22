import { Options } from '@marketplace/core/configuration/util';

const START_WITH_CHOICES = ['list', 'map'] as const;

export interface FiltersOnTopOptions {
  readonly startWith: (typeof START_WITH_CHOICES)[number];
  readonly stickyFilters: boolean;
}

export const FILTERS_ON_TOP_DEFAULTS: FiltersOnTopOptions = {
  startWith: 'list',
  stickyFilters: true,
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readFiltersOnTopOptions({
  startWith,
  stickyFilters,
}: Options): FiltersOnTopOptions {
  return {
    startWith:
      START_WITH_CHOICES.find((known) => known === startWith) ??
      FILTERS_ON_TOP_DEFAULTS.startWith,
    stickyFilters:
      typeof stickyFilters === 'boolean'
        ? stickyFilters
        : FILTERS_ON_TOP_DEFAULTS.stickyFilters,
  };
}
