/** What a market can choose about this widget. */
export interface MemberCountOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MEMBER_COUNT_DEFAULTS: MemberCountOptions = {
  title: 'Members by plan',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMemberCountOptions(
  options: Partial<MemberCountOptions> = {},
): MemberCountOptions {
  const chosen = { ...MEMBER_COUNT_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
