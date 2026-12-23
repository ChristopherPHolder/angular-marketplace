/** What a market can choose about this widget. */
export interface RecyclableShareOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RECYCLABLE_SHARE_DEFAULTS: RecyclableShareOptions = {
  title: 'Items by kind',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRecyclableShareOptions(
  options: Partial<RecyclableShareOptions> = {},
): RecyclableShareOptions {
  const chosen = { ...RECYCLABLE_SHARE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
