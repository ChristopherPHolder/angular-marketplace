/** One line in the studio. */
export interface FreeAllowancePart {
  readonly name: string;
  readonly share: number;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface FreeAllowanceOptions {
  readonly title: string;
  readonly parts: readonly FreeAllowancePart[];
}

export const FREE_ALLOWANCE_DEFAULTS: FreeAllowanceOptions = {
  title: 'Free allowance used',
  parts: [
    {
      name: 'Private sellers',
      share: 46,
      text: 'Of five free a month',
    },
    {
      name: 'Small shops',
      share: 83,
      text: 'Of fifty free a month',
    },
    {
      name: 'Large shops',
      share: 97,
      text: 'Nearly all pay beyond it',
    },
  ],
};

/** Fills the gaps. */
export function readFreeAllowanceOptions(
  options: Partial<FreeAllowanceOptions> = {},
): FreeAllowanceOptions {
  return { ...FREE_ALLOWANCE_DEFAULTS, ...options };
}
