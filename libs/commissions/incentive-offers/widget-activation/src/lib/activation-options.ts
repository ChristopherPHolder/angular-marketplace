/** What a market can choose about this widget. */
export interface ActivationOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const ACTIVATION_DEFAULTS: ActivationOptions = {
  title: 'Offers live',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readActivationOptions(
  options: Partial<ActivationOptions> = {},
): ActivationOptions {
  return { ...ACTIVATION_DEFAULTS, ...options };
}
