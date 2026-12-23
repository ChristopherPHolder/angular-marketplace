/** What a market can choose about this widget. */
export interface NextWebinarOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEXT_WEBINAR_DEFAULTS: NextWebinarOptions = {
  title: 'Next webinar',
  link: 'Have a look',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readNextWebinarOptions(
  options: Partial<NextWebinarOptions> = {},
): NextWebinarOptions {
  return { ...NEXT_WEBINAR_DEFAULTS, ...options };
}
