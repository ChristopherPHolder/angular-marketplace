/** What a market can choose about this widget. */
export interface ConsignmentsToAnswerOptions {
  readonly title: string;
  readonly count: number;
  readonly whenEmpty: 'hide' | 'say';
}

export const CONSIGNMENTS_TO_ANSWER_DEFAULTS: ConsignmentsToAnswerOptions = {
  title: 'Consignments to answer',
  count: 6,
  whenEmpty: 'say',
};

/** Fills the gaps, and keeps numbers within what makes sense. */
export function readConsignmentsToAnswerOptions(
  options: Partial<ConsignmentsToAnswerOptions> = {},
): ConsignmentsToAnswerOptions {
  const chosen = { ...CONSIGNMENTS_TO_ANSWER_DEFAULTS, ...options };
  return {
    ...chosen,
    count: Math.min(24, Math.max(1, chosen.count)),
  };
}
