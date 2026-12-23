/** What a market can choose about this widget. */
export interface ContentToApproveOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CONTENT_TO_APPROVE_DEFAULTS: ContentToApproveOptions = {
  title: 'To approve',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readContentToApproveOptions(
  options: Partial<ContentToApproveOptions> = {},
): ContentToApproveOptions {
  const chosen = { ...CONTENT_TO_APPROVE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
