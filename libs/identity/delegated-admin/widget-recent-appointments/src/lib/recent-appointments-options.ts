/** What a market can choose about this widget. */
export interface RecentAppointmentsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RECENT_APPOINTMENTS_DEFAULTS: RecentAppointmentsOptions = {
  title: 'Newest companies',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRecentAppointmentsOptions(
  options: Partial<RecentAppointmentsOptions> = {},
): RecentAppointmentsOptions {
  const chosen = { ...RECENT_APPOINTMENTS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
