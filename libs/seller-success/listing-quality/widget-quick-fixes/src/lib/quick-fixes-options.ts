/** One line in the studio. */
export interface QuickFixesThing {
  readonly name: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface QuickFixesOptions {
  readonly title: string;
  readonly rows: readonly QuickFixesThing[];
}

export const QUICK_FIXES_DEFAULTS: QuickFixesOptions = {
  title: 'Quick fixes',
  rows: [
    {
      name: 'Add more photos',
      text: 'Four or more sell faster',
    },
    {
      name: 'Write a longer description',
      text: 'Say the condition and size',
    },
    {
      name: 'Name the brand',
      text: 'People search for it',
    },
  ],
};

/** Fills the gaps. */
export function readQuickFixesOptions(
  options: Partial<QuickFixesOptions> = {},
): QuickFixesOptions {
  return { ...QUICK_FIXES_DEFAULTS, ...options };
}
