/** What a market can choose about this widget. */
export interface RolesWithoutHoldersOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const ROLES_WITHOUT_HOLDERS_DEFAULTS: RolesWithoutHoldersOptions = {
  title: 'Roles in draft',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readRolesWithoutHoldersOptions(
  options: Partial<RolesWithoutHoldersOptions> = {},
): RolesWithoutHoldersOptions {
  const chosen = { ...ROLES_WITHOUT_HOLDERS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
