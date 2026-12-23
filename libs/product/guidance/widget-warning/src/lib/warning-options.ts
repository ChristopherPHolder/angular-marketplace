/** What a market can choose about this widget. */
export interface WarningOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const WARNING_DEFAULTS: WarningOptions = {
  title: 'Please note',
  attribute: 'warnings',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readWarningOptions(
  options: Partial<WarningOptions> = {},
): WarningOptions {
  return { ...WARNING_DEFAULTS, ...options };
}
