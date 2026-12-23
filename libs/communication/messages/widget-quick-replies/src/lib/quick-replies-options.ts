/** One line in the studio. */
export interface QuickRepliesTag {
  readonly name: string;
}

/** What a market can choose about this widget. */
export interface QuickRepliesOptions {
  readonly title: string;
  readonly tags: readonly QuickRepliesTag[];
}

export const QUICK_REPLIES_DEFAULTS: QuickRepliesOptions = {
  title: 'Quick replies',
  tags: [
    {
      name: 'Yes, it is still there',
    },
    {
      name: 'You can pick it up today',
    },
    {
      name: 'The price is firm',
    },
    {
      name: 'I can send more pictures',
    },
  ],
};

/** Fills the gaps. */
export function readQuickRepliesOptions(
  options: Partial<QuickRepliesOptions> = {},
): QuickRepliesOptions {
  return { ...QUICK_REPLIES_DEFAULTS, ...options };
}
