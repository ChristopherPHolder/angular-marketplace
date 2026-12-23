/** What a market can choose about this widget. */
export interface NotFoundOptions {
  readonly title: string;
  readonly text: string;
  readonly label: string;
  readonly link: string;
}

export const NOT_FOUND_DEFAULTS: NotFoundOptions = {
  title: 'There is nothing at this address',
  text: 'It may have been sold, or somebody mistyped it. Look for it here.',
  label: 'To the start page',
  link: '',
};

/** Fills the gaps. */
export function readNotFoundOptions(
  options: Partial<NotFoundOptions> = {},
): NotFoundOptions {
  return { ...NOT_FOUND_DEFAULTS, ...options };
}
