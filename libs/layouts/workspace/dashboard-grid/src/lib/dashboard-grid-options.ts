import { Options } from '@marketplace/core/configuration/util';

const DETAILS = ['beside', 'below'] as const;

export interface DashboardGridOptions {
  readonly detail: (typeof DETAILS)[number];
  /** For markets where what is due matters more than the numbers. */
  readonly detailFirst: boolean;
}

export const DASHBOARD_GRID_DEFAULTS: DashboardGridOptions = {
  detail: 'beside',
  detailFirst: false,
};

/** Configuration may hold anything: what makes no sense gets its default. */
export function readDashboardGridOptions({
  detail,
  detailFirst,
}: Options): DashboardGridOptions {
  return {
    detail:
      DETAILS.find((known) => known === detail) ??
      DASHBOARD_GRID_DEFAULTS.detail,
    detailFirst:
      typeof detailFirst === 'boolean'
        ? detailFirst
        : DASHBOARD_GRID_DEFAULTS.detailFirst,
  };
}
