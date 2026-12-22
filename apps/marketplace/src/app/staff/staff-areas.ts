import { IconName } from '@marketplace/design-system/icon';

/** The parts of the app for the people who run a market. */
export const STAFF_AREAS: readonly {
  readonly path: string;
  readonly label: string;
  readonly icon: IconName;
}[] = [
  { path: 'studio', label: 'Studio', icon: 'sliders' },
  { path: 'analytics', label: 'Analytics', icon: 'chart' },
  { path: 'operations', label: 'Operations', icon: 'shield' },
  { path: 'platform', label: 'Platform', icon: 'globe' },
];

export const isStaffArea = (path: string) =>
  STAFF_AREAS.some((area) => area.path === path);
