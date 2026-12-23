/** What a market can choose about this widget. */
export interface AcceptanceOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const ACCEPTANCE_DEFAULTS: AcceptanceOptions = {
  title: 'Quotes accepted',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readAcceptanceOptions(
  options: Partial<AcceptanceOptions> = {},
): AcceptanceOptions {
  return { ...ACCEPTANCE_DEFAULTS, ...options };
}
