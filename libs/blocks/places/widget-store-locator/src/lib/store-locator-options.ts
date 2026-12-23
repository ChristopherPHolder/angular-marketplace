/** What a market can choose about this widget. */
export interface StoreLocatorOptions {
  readonly title: string;
  readonly text: string;
  readonly asksPosition: boolean;
  readonly whenEmpty: 'hide' | 'say';
}

export const STORE_LOCATOR_DEFAULTS: StoreLocatorOptions = {
  title: 'Our stores',
  text: '',
  asksPosition: true,
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readStoreLocatorOptions(
  options: Partial<StoreLocatorOptions> = {},
): StoreLocatorOptions {
  return { ...STORE_LOCATOR_DEFAULTS, ...options };
}
