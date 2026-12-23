/** What a market can choose about this widget. */
export interface CallbackSlotOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const CALLBACK_SLOT_DEFAULTS: CallbackSlotOptions = {
  title: 'Next answer due',
  link: 'Open the case',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readCallbackSlotOptions(
  options: Partial<CallbackSlotOptions> = {},
): CallbackSlotOptions {
  return { ...CALLBACK_SLOT_DEFAULTS, ...options };
}
