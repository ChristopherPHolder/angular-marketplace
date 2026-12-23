/** What a market can choose about this widget. */
export interface MyPermissionsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MY_PERMISSIONS_DEFAULTS: MyPermissionsOptions = {
  title: 'My roles',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMyPermissionsOptions(
  options: Partial<MyPermissionsOptions> = {},
): MyPermissionsOptions {
  const chosen = { ...MY_PERMISSIONS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
