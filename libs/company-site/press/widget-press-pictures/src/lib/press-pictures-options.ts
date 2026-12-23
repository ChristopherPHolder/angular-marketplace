/** What a market can choose about this widget. */
export interface PressPicturesOptions {
  readonly heading: string;
  readonly text: string;
  /** The folder of the media library that everybody may see here. */
  readonly folder: string;
}

export const PRESS_PICTURES_DEFAULTS: PressPicturesOptions = {
  heading: 'To print and to show',
  text: 'Free for reports about {company}, as long as the credit stands next to it. Please ask before you change a picture.',
  folder: 'Press',
};

/** Fills the gaps. */
export function readPressPicturesOptions(
  options: Partial<PressPicturesOptions> = {},
): PressPicturesOptions {
  return { ...PRESS_PICTURES_DEFAULTS, ...options };
}
