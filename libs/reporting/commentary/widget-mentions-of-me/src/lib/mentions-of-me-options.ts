/** What a market can choose about this widget. */
export interface MentionsOfMeOptions {
  readonly title: string;
  readonly text: string;
  readonly link: string;
  readonly path: string;
  readonly canClose: boolean;
}

export const MENTIONS_OF_ME_DEFAULTS: MentionsOfMeOptions = {
  title: 'Mentions of you',
  text: 'Somebody mentioned you in a note on a report.',
  link: 'Read the notes',
  path: 'reporting/commentary',
  canClose: true,
};

/** Fills the gaps. */
export function readMentionsOfMeOptions(
  options: Partial<MentionsOfMeOptions> = {},
): MentionsOfMeOptions {
  return { ...MENTIONS_OF_ME_DEFAULTS, ...options };
}
