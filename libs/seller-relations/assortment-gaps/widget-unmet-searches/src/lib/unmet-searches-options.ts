/** One line in the studio. */
export interface UnmetSearchesPoint {
  readonly label: string;
  readonly value: number;
}

/** What a market can choose about this widget. */
export interface UnmetSearchesOptions {
  readonly title: string;
  readonly rows: readonly UnmetSearchesPoint[];
}

export const UNMET_SEARCHES_DEFAULTS: UnmetSearchesOptions = {
  title: 'Unmet searches',
  rows: [
    {
      label: 'cargo trailer for bikes',
      value: 612,
    },
    {
      label: 'repair kit for tents',
      value: 448,
    },
    {
      label: 'left-handed scissors',
      value: 301,
    },
    {
      label: 'analogue camera film',
      value: 275,
    },
  ],
};

/** Fills the gaps. */
export function readUnmetSearchesOptions(
  options: Partial<UnmetSearchesOptions> = {},
): UnmetSearchesOptions {
  return { ...UNMET_SEARCHES_DEFAULTS, ...options };
}
