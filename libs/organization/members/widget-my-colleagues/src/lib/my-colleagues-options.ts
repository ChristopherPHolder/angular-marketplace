/** What a market can choose about this widget. */
export interface MyColleaguesOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const MY_COLLEAGUES_DEFAULTS: MyColleaguesOptions = {
  title: 'My colleagues',
  count: 8,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readMyColleaguesOptions(
  options: Partial<MyColleaguesOptions> = {},
): MyColleaguesOptions {
  const chosen = { ...MY_COLLEAGUES_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
