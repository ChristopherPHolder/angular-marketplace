/** One line in the studio. */
export interface IdeasPlannedRecord {
  readonly idea: string;
  readonly state: string;
  readonly when: string;
}

/** What a market can choose about this widget. */
export interface IdeasPlannedOptions {
  readonly title: string;
  readonly rows: readonly IdeasPlannedRecord[];
}

export const IDEAS_PLANNED_DEFAULTS: IdeasPlannedOptions = {
  title: 'Ideas planned',
  rows: [
    {
      idea: 'Bulk price changes',
      state: 'Being built',
      when: 'February',
    },
    {
      idea: 'Holiday mode',
      state: 'Designed',
      when: 'April',
    },
    {
      idea: 'Payout calendar',
      state: 'Planned',
      when: 'Summer',
    },
  ],
};

/** Fills the gaps. */
export function readIdeasPlannedOptions(
  options: Partial<IdeasPlannedOptions> = {},
): IdeasPlannedOptions {
  return { ...IDEAS_PLANNED_DEFAULTS, ...options };
}
