/** What a market can choose about this widget. */
export interface ClientStatusOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CLIENT_STATUS_DEFAULTS: ClientStatusOptions = {
  title: 'Clients',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readClientStatusOptions(
  options: Partial<ClientStatusOptions> = {},
): ClientStatusOptions {
  const chosen = { ...CLIENT_STATUS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
