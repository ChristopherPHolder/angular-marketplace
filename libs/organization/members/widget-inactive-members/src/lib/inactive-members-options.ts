/** What a market can choose about this widget. */
export interface InactiveMembersOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const INACTIVE_MEMBERS_DEFAULTS: InactiveMembersOptions = {
  title: 'Not seen lately',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readInactiveMembersOptions(
  options: Partial<InactiveMembersOptions> = {},
): InactiveMembersOptions {
  const chosen = { ...INACTIVE_MEMBERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
