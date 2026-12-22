/** What a market can choose about this widget. */
export interface SubscribeAndSaveOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const SUBSCRIBE_AND_SAVE_DEFAULTS: SubscribeAndSaveOptions = {
  title: 'Let it come by itself',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readSubscribeAndSaveOptions(
  options: Partial<SubscribeAndSaveOptions> = {},
): SubscribeAndSaveOptions {
  return { ...SUBSCRIBE_AND_SAVE_DEFAULTS, ...options };
}
