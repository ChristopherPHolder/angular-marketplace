/** What a market can choose about this widget. */
export interface NextCollectionOptions {
  readonly title: string;
  readonly link: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const NEXT_COLLECTION_DEFAULTS: NextCollectionOptions = {
  title: 'Next collection',
  link: 'Have a look',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readNextCollectionOptions(
  options: Partial<NextCollectionOptions> = {},
): NextCollectionOptions {
  return { ...NEXT_COLLECTION_DEFAULTS, ...options };
}
