/** What a market can choose about this widget. */
export interface RecallNoticeOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const RECALL_NOTICE_DEFAULTS: RecallNoticeOptions = {
  title: 'Running recalls',
  count: 6,
  whenEmpty: 'hide',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRecallNoticeOptions(
  options: Partial<RecallNoticeOptions> = {},
): RecallNoticeOptions {
  const chosen = { ...RECALL_NOTICE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
