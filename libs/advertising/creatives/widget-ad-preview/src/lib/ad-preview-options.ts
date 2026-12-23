/** What a market can choose about this widget. */
export interface AdPreviewOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const AD_PREVIEW_DEFAULTS: AdPreviewOptions = {
  title: 'How your ad looks',
  link: 'Change it',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readAdPreviewOptions(
  options: Partial<AdPreviewOptions> = {},
): AdPreviewOptions {
  return { ...AD_PREVIEW_DEFAULTS, ...options };
}
