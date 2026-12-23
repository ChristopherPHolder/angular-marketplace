/** What a market can choose about this widget. */
export interface MemberCardOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const MEMBER_CARD_DEFAULTS: MemberCardOptions = {
  title: 'Meet a member',
  link: 'See the profile',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readMemberCardOptions(
  options: Partial<MemberCardOptions> = {},
): MemberCardOptions {
  return { ...MEMBER_CARD_DEFAULTS, ...options };
}
