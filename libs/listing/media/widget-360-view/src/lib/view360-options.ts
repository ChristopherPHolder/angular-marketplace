/** What a market can choose about this widget. */
export interface View360Options {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const VIEW360_DEFAULTS: View360Options = {
  title: 'Look at it from all sides',
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readView360Options(
  options: Partial<View360Options> = {},
): View360Options {
  return { ...VIEW360_DEFAULTS, ...options };
}
