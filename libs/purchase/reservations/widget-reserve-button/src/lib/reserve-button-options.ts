/** What a market can choose about this widget. */
export interface ReserveButtonOptions {
  readonly title: string;
  readonly text: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const RESERVE_BUTTON_DEFAULTS: ReserveButtonOptions = {
  title: 'Reserve it',
  text: 'The seller holds it for you, and nobody else can buy it meanwhile.',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readReserveButtonOptions(
  options: Partial<ReserveButtonOptions> = {},
): ReserveButtonOptions {
  return { ...RESERVE_BUTTON_DEFAULTS, ...options };
}
