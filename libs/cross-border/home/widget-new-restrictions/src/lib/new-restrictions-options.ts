/** What a market can choose about this widget. */
export interface NewRestrictionsOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEW_RESTRICTIONS_DEFAULTS: NewRestrictionsOptions = {
  title: 'New restrictions',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readNewRestrictionsOptions(
  options: Partial<NewRestrictionsOptions> = {},
): NewRestrictionsOptions {
  const chosen = { ...NEW_RESTRICTIONS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
