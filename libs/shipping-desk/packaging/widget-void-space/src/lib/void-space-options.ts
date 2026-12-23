/** What a market can choose about this widget. */
export interface VoidSpaceOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const VOID_SPACE_DEFAULTS: VoidSpaceOptions = {
  title: 'Measured items',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readVoidSpaceOptions(
  options: Partial<VoidSpaceOptions> = {},
): VoidSpaceOptions {
  return { ...VOID_SPACE_DEFAULTS, ...options };
}
