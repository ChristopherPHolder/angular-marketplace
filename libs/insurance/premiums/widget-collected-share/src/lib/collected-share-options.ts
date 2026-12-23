/** What a market can choose about this widget. */
export interface CollectedShareOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const COLLECTED_SHARE_DEFAULTS: CollectedShareOptions = {
  title: 'Premiums collected',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readCollectedShareOptions(
  options: Partial<CollectedShareOptions> = {},
): CollectedShareOptions {
  return { ...COLLECTED_SHARE_DEFAULTS, ...options };
}
