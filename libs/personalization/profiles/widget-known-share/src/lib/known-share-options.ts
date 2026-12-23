/** What a market can choose about this widget. */
export interface KnownShareOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const KNOWN_SHARE_DEFAULTS: KnownShareOptions = {
  title: 'Known people',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readKnownShareOptions(
  options: Partial<KnownShareOptions> = {},
): KnownShareOptions {
  return { ...KNOWN_SHARE_DEFAULTS, ...options };
}
