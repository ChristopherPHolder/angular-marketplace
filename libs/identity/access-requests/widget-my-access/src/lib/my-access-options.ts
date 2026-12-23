/** What a market can choose about this widget. */
export interface MyAccessOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MY_ACCESS_DEFAULTS: MyAccessOptions = {
  title: 'Roles you can ask for',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMyAccessOptions(
  options: Partial<MyAccessOptions> = {},
): MyAccessOptions {
  const chosen = { ...MY_ACCESS_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
