/** What a market can choose about this widget. */
export interface ValuationTeaserOptions {
  readonly title: string;
  readonly text: string;
}

export function readValuationTeaserOptions(
  options: Partial<ValuationTeaserOptions> = {},
): ValuationTeaserOptions {
  return {
    title: 'What is it worth?',
    text: 'Say what it is, and see what similar things cost.',
    ...options,
  };
}
