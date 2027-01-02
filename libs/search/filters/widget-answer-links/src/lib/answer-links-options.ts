/** One answer a market wrote something about. */
export interface DrawnAnswer {
  /** As it is in the catalog. */
  readonly answer: string;
  /** What to call it here, such as “Yachts” for “Yacht”. */
  readonly label?: string;
  readonly picture?: string;
  /** How wide the picture is, in percent, so one can be larger than another. */
  readonly size?: string;
}

/** What a market can choose about this widget. */
export interface AnswerLinksOptions {
  readonly title: string;
  /** What is for sale, by its name in the catalog, such as `boat`. */
  readonly type: string;
  /** Whose answers these are, such as `state`. */
  readonly attribute: string;
  readonly count: number;
  /** Only these and in this order. Those with the most without any. */
  readonly answers: readonly DrawnAnswer[];
  /** Answers that are no place to go to, such as “Everywhere”. */
  readonly without: readonly string[];
  readonly whenEmpty: 'hide' | 'say';
}

export const ANSWER_LINKS_DEFAULTS: AnswerLinksOptions = {
  title: '',
  type: '',
  attribute: '',
  count: 9,
  answers: [],
  without: [],
  whenEmpty: 'hide',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readAnswerLinksOptions(
  options: Partial<AnswerLinksOptions> = {},
): AnswerLinksOptions {
  const chosen = { ...ANSWER_LINKS_DEFAULTS, ...options };
  return { ...chosen, count: Math.min(30, Math.max(2, chosen.count)) };
}
