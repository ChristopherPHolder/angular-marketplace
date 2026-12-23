/** What a market can choose about this widget. */
export interface ClassifiedShareOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CLASSIFIED_SHARE_DEFAULTS: ClassifiedShareOptions = {
  title: 'Measures by group',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readClassifiedShareOptions(
  options: Partial<ClassifiedShareOptions> = {},
): ClassifiedShareOptions {
  const chosen = { ...CLASSIFIED_SHARE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
