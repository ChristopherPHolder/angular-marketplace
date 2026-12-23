/** What a market can choose about this widget. */
export interface FixStatusOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const FIX_STATUS_DEFAULTS: FixStatusOptions = {
  title: 'Problems fixed',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readFixStatusOptions(
  options: Partial<FixStatusOptions> = {},
): FixStatusOptions {
  return { ...FIX_STATUS_DEFAULTS, ...options };
}
