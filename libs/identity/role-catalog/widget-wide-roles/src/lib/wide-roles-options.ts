/** What a market can choose about this widget. */
export interface WideRolesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const WIDE_ROLES_DEFAULTS: WideRolesOptions = {
  title: 'Wide roles',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readWideRolesOptions(
  options: Partial<WideRolesOptions> = {},
): WideRolesOptions {
  const chosen = { ...WIDE_ROLES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
