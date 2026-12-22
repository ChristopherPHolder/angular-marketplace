/** What a market can choose about this widget. */
export interface ShareMenuOptions {
  readonly text: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const SHARE_MENU_DEFAULTS: ShareMenuOptions = {
  text: 'Have a look at this:',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readShareMenuOptions(
  options: Partial<ShareMenuOptions> = {},
): ShareMenuOptions {
  return { ...SHARE_MENU_DEFAULTS, ...options };
}
