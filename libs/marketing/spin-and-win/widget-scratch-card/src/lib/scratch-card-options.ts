/** One line in the studio. */
export interface ScratchCardRow {
  readonly name: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface ScratchCardOptions {
  readonly title: string;
  readonly rows: readonly ScratchCardRow[];
}

export const SCRATCH_CARD_DEFAULTS: ScratchCardOptions = {
  title: 'Scratch and win',
  rows: [
    {
      name: 'Left field',
      text: 'Ten percent off',
    },
    {
      name: 'Middle field',
      text: 'Free delivery',
    },
    {
      name: 'Right field',
      text: 'Try again tomorrow',
    },
  ],
};

/** Fills the gaps. */
export function readScratchCardOptions(
  options: Partial<ScratchCardOptions> = {},
): ScratchCardOptions {
  return { ...SCRATCH_CARD_DEFAULTS, ...options };
}
