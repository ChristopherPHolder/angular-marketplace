/** What a market can choose about this widget. */
export interface ExampleGalleryOptions {
  readonly title: string;
  readonly attribute: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const EXAMPLE_GALLERY_DEFAULTS: ExampleGalleryOptions = {
  title: 'Made with it',
  attribute: 'examples',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readExampleGalleryOptions(
  options: Partial<ExampleGalleryOptions> = {},
): ExampleGalleryOptions {
  return { ...EXAMPLE_GALLERY_DEFAULTS, ...options };
}
