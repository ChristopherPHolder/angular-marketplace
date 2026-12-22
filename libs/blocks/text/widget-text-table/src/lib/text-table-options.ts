/** What a market can choose about this widget. */
export interface TextTableOptions {
  readonly title: string;
  readonly columns: readonly string[];
  readonly rows: readonly string[];
}

export const TEXT_TABLE_DEFAULTS: TextTableOptions = {
  title: 'Where to find what',
  columns: ['You want to know', 'You find it'],
  rows: [
    'What it costs | On its page, below the name',
    'Who offers it | On its page, with what others say about them',
    'What you saved | Behind the heart in the menu',
  ],
};

/** Fills the gaps. */
export function readTextTableOptions(
  options: Partial<TextTableOptions> = {},
): TextTableOptions {
  return { ...TEXT_TABLE_DEFAULTS, ...options };
}
