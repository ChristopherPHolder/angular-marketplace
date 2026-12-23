/** What a market can choose about this widget. */
export interface HandoverStatusOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const HANDOVER_STATUS_DEFAULTS: HandoverStatusOptions = {
  title: 'Meeting the seller',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readHandoverStatusOptions(
  options: Partial<HandoverStatusOptions> = {},
): HandoverStatusOptions {
  return { ...HANDOVER_STATUS_DEFAULTS, ...options };
}
