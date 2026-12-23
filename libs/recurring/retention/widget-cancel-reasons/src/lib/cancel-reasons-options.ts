/** One line in the studio. */
export interface CancelReasonsRecord {
  readonly name: string;
  readonly share: number;
  readonly answer: string;
}

/** What a market can choose about this widget. */
export interface CancelReasonsOptions {
  readonly title: string;
  readonly rows: readonly CancelReasonsRecord[];
}

export const CANCEL_REASONS_DEFAULTS: CancelReasonsOptions = {
  title: 'Why people cancel',
  rows: [
    {
      name: 'Too expensive',
      share: 38,
      answer: 'A smaller plan',
    },
    {
      name: 'Not used',
      share: 27,
      answer: 'A pause',
    },
    {
      name: 'Found something else',
      share: 18,
      answer: 'A month free',
    },
    {
      name: 'Other',
      share: 17,
      answer: 'Ask what was missing',
    },
  ],
};

/** Fills the gaps. */
export function readCancelReasonsOptions(
  options: Partial<CancelReasonsOptions> = {},
): CancelReasonsOptions {
  return { ...CANCEL_REASONS_DEFAULTS, ...options };
}
