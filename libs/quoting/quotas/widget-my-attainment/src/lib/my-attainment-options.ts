/** What a market can choose about this widget. */
export interface MyAttainmentOptions {
  readonly title: string;
  readonly whenEmpty: 'hide' | 'say';
}

export const MY_ATTAINMENT_DEFAULTS: MyAttainmentOptions = {
  title: 'Your quota',
  whenEmpty: 'say',
};

/** Fills the gaps. */
export function readMyAttainmentOptions(
  options: Partial<MyAttainmentOptions> = {},
): MyAttainmentOptions {
  return { ...MY_ATTAINMENT_DEFAULTS, ...options };
}
