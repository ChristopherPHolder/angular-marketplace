/** What a market can choose about this widget. */
export interface ActiveMembersOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const ACTIVE_MEMBERS_DEFAULTS: ActiveMembersOptions = {
  title: 'Active members',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readActiveMembersOptions(
  options: Partial<ActiveMembersOptions> = {},
): ActiveMembersOptions {
  return { ...ACTIVE_MEMBERS_DEFAULTS, ...options };
}
