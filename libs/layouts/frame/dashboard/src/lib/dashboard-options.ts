import { Options } from '@marketplace/core/configuration/util';

const DENSITYS = ['comfortable', 'compact'] as const;

export interface DashboardOptions {
  readonly density: (typeof DENSITYS)[number];
  readonly asideOpen: boolean;
}

export const DASHBOARD_DEFAULTS: DashboardOptions = {
  density: 'comfortable',
  asideOpen: true,
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readDashboardOptions({
  density,
  asideOpen,
}: Options): DashboardOptions {
  return {
    density:
      DENSITYS.find((known) => known === density) ?? DASHBOARD_DEFAULTS.density,
    asideOpen:
      typeof asideOpen === 'boolean' ? asideOpen : DASHBOARD_DEFAULTS.asideOpen,
  };
}
