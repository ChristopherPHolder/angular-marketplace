/** The two versions every layout and widget design can differ between. */
export type Screen = 'phone' | 'desktop';

/** One setting for every screen, or one for each. */
export type PerScreen<T extends string | number> = T | Record<Screen, T>;

export function forScreen<T extends string | number>(
  setting: PerScreen<T>,
  screen: Screen,
): T {
  return typeof setting === 'object' ? setting[screen] : setting;
}
