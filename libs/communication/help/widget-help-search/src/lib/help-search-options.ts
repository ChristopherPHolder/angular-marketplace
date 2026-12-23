/** One line in the studio. */
export interface HelpSearchKnown {
  readonly name: string;
  readonly note: string;
}

/** Something people may type in. */
export interface HelpSearchExample {
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface HelpSearchOptions {
  readonly title: string;
  readonly known: readonly HelpSearchKnown[];
  readonly question: string;
  readonly examples: readonly HelpSearchExample[];
}

export const HELP_SEARCH_DEFAULTS: HelpSearchOptions = {
  title: 'How can we help?',
  known: [
    {
      name: 'Refund money back',
      note: 'Read “Getting your money back” in the help',
    },
    {
      name: 'Delivery parcel late',
      note: 'Read “Where is my parcel” in the help',
    },
    {
      name: 'Password sign in',
      note: 'Read “Getting back into your account” in the help',
    },
    {
      name: 'Fees selling cost',
      note: 'Read “What selling costs” in the help',
    },
  ],
  question: 'What do you need help with?',
  examples: [
    {
      text: 'Refund',
    },
    {
      text: 'Delivery',
    },
  ],
};

/** Fills the gaps. */
export function readHelpSearchOptions(
  options: Partial<HelpSearchOptions> = {},
): HelpSearchOptions {
  return { ...HELP_SEARCH_DEFAULTS, ...options };
}
