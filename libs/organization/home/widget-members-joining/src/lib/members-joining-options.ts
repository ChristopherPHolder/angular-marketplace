/** What a market can choose about this widget. */
export interface MembersJoiningOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MEMBERS_JOINING_DEFAULTS: MembersJoiningOptions = {
  title: 'Joining soon',
  count: 5,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMembersJoiningOptions(
  options: Partial<MembersJoiningOptions> = {},
): MembersJoiningOptions {
  const chosen = { ...MEMBERS_JOINING_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
