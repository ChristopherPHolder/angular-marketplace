/** What a market can choose about this widget. */
export interface NewMatchesOptions {
  readonly title: string;
}

export const NEW_MATCHES_DEFAULTS: NewMatchesOptions = {
  title: 'New in your saved searches',
};

/** Fills the gaps. */
export function readNewMatchesOptions(
  options: Partial<NewMatchesOptions> = {},
): NewMatchesOptions {
  return { ...NEW_MATCHES_DEFAULTS, ...options };
}
