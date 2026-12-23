/** What a market can choose about this widget. */
export interface NextCollectionOptions {
  readonly title: string;
  readonly text: string;
  readonly link: string;
  readonly path: string;
  readonly canClose: boolean;
}

export const NEXT_COLLECTION_DEFAULTS: NextCollectionOptions = {
  title: 'Next collection',
  text: 'Have returns ready before the next collection.',
  link: 'See drop-off places',
  path: 'returns-center/drop-off',
  canClose: true,
};

/** Fills the gaps. */
export function readNextCollectionOptions(
  options: Partial<NextCollectionOptions> = {},
): NextCollectionOptions {
  return { ...NEXT_COLLECTION_DEFAULTS, ...options };
}
