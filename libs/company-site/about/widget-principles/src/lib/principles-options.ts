/** Something the company believes, and what it costs to mean it. */
export interface Principle {
  readonly title: string;
  readonly text: string;
  /** What follows from it. */
  readonly does: string;
  /** What the company gives up for it. */
  readonly never: string;
}

/** What a market can choose about this widget. */
export interface PrinciplesOptions {
  readonly heading: string;
  readonly text: string;
  readonly principles: readonly Principle[];
}

export const PRINCIPLES_DEFAULTS: PrinciplesOptions = {
  heading: 'What we hold ourselves to',
  text: 'A principle that costs nothing isn’t one. So we also say what we don’t do because of it.',
  principles: [
    {
      title: 'Both sides have to win',
      text: 'A trade where one of the two feels cheated is the last one they make here.',
      does: 'We show buyers and sellers the same numbers, also what we earn.',
      never: 'We never tell one side what the other one is ready to pay.',
    },
    {
      title: 'The price is the price',
      text: 'What somebody sees first is what they pay in the end.',
      does: 'Fees and shipping are part of the price from the first page on.',
      never: 'We never invent a countdown or the last one in stock.',
    },
    {
      title: 'Used is good',
      text: 'The best thing is often the one that exists already.',
      does: 'We help to check, repair and describe what had an owner before.',
      never: 'We never rank new things higher because they earn us more.',
    },
    {
      title: 'A person answers',
      text: 'When something goes wrong, people want to talk to somebody who can decide.',
      does: 'Everybody here spends two days a year in customer service.',
      never: 'We never hide the phone number.',
    },
  ],
};

/** Fills the gaps. */
export function readPrinciplesOptions(
  options: Partial<PrinciplesOptions> = {},
): PrinciplesOptions {
  return { ...PRINCIPLES_DEFAULTS, ...options };
}
