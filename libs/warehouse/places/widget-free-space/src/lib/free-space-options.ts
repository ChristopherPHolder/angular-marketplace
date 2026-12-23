/** What a market can choose about this widget. */
export interface FreeSpaceOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const FREE_SPACE_DEFAULTS: FreeSpaceOptions = {
  title: 'Free space',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readFreeSpaceOptions(
  options: Partial<FreeSpaceOptions> = {},
): FreeSpaceOptions {
  return { ...FREE_SPACE_DEFAULTS, ...options };
}
