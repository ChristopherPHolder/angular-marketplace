/** What a market can choose about this widget. */
export interface RecoveredOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const RECOVERED_DEFAULTS: RecoveredOptions = {
  title: 'Invoices recovered',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readRecoveredOptions(
  options: Partial<RecoveredOptions> = {},
): RecoveredOptions {
  return { ...RECOVERED_DEFAULTS, ...options };
}
