/** What a market can choose about this widget. */
export interface CallbackDueOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CALLBACK_DUE_DEFAULTS: CallbackDueOptions = {
  title: 'Call back',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readCallbackDueOptions(
  options: Partial<CallbackDueOptions> = {},
): CallbackDueOptions {
  const chosen = { ...CALLBACK_DUE_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
