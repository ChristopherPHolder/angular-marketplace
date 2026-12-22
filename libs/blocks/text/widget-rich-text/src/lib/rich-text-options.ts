/** What a market can choose about this widget. */
export interface RichTextOptions {
  readonly title: string;
  readonly lines: readonly string[];
}

export const RICH_TEXT_DEFAULTS: RichTextOptions = {
  title: 'Good to know',
  lines: [
    'Everything here is offered by people and shops. Each of them has a page with what they sell and what others say about them.',
    '## Before you decide',
    '- Look at all the pictures',
    '- Read what the seller writes about it',
    '- Ask what you want to know',
    '> If you aren’t sure, save it and come back tomorrow.',
  ],
};

/** Fills the gaps. */
export function readRichTextOptions(
  options: Partial<RichTextOptions> = {},
): RichTextOptions {
  return { ...RICH_TEXT_DEFAULTS, ...options };
}
