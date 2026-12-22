/** Something people may type in. */
export interface NumberFieldExample {
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface NumberFieldOptions {
  readonly title: string;
  readonly question: string;
  readonly examples: readonly NumberFieldExample[];
}

export const NUMBER_FIELD_DEFAULTS: NumberFieldOptions = {
  title: 'Do you have a number?',
  question: 'Article, part or serial number',
  examples: [
    {
      text: '4006381333931',
    },
    {
      text: '978 3 16 148410 0',
    },
    {
      text: 'HS-040917',
    },
  ],
};

/** Fills the gaps. */
export function readNumberFieldOptions(
  options: Partial<NumberFieldOptions> = {},
): NumberFieldOptions {
  return { ...NUMBER_FIELD_DEFAULTS, ...options };
}
