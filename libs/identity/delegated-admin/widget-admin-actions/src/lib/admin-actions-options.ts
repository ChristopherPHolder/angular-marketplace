/** What a market can choose about this widget. */
export interface AdminActionsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const ADMIN_ACTIONS_DEFAULTS: AdminActionsOptions = {
  title: 'Roles by owner',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAdminActionsOptions(
  options: Partial<AdminActionsOptions> = {},
): AdminActionsOptions {
  const chosen = { ...ADMIN_ACTIONS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(20, Math.max(1, chosen.count)),
  };
}
