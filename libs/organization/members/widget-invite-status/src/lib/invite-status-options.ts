/** What a market can choose about this widget. */
export interface InviteStatusOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const INVITE_STATUS_DEFAULTS: InviteStatusOptions = {
  title: 'Invitations and members',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readInviteStatusOptions(
  options: Partial<InviteStatusOptions> = {},
): InviteStatusOptions {
  const chosen = { ...INVITE_STATUS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
