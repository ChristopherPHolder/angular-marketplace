import { Options } from '@marketplace/core/configuration/util';

const DENSITYS = ['comfortable', 'compact'] as const;

export interface DashboardOptions {
  readonly density: (typeof DENSITYS)[number];
  readonly asideOpen: boolean;
}

export const DEFAULTS: DashboardOptions = {
  density: 'comfortable',
  asideOpen: true,
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readOptions({ density, asideOpen }: Options): DashboardOptions {
  return {
    density: DENSITYS.find((known) => known === density) ?? DEFAULTS.density,
    asideOpen: typeof asideOpen === 'boolean' ? asideOpen : DEFAULTS.asideOpen,
  };
}
