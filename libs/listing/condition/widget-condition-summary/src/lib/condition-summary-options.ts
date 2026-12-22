/** One level, and what it means. */
export interface ConditionSummaryLevel {
  readonly name: string;
  readonly text: string;
}

/** What a market can choose about this widget. */
export interface ConditionSummaryOptions {
  readonly title: string;
  readonly attribute: string;
  readonly levels: readonly ConditionSummaryLevel[];
  readonly whenEmpty: 'hide' | 'say';
}

export const CONDITION_SUMMARY_DEFAULTS: ConditionSummaryOptions = {
  title: 'Condition',
  attribute: 'condition',
  levels: [
    {
      name: 'For parts',
      text: 'Doesn’t work, or not all of it',
    },
    {
      name: 'Used',
      text: 'Works, and shows its age',
    },
    {
      name: 'Good',
      text: 'Works as it should, with small marks from use',
    },
    {
      name: 'Like new',
      text: 'Hardly used. You have to look for marks',
    },
    {
      name: 'New',
      text: 'Never used, in its packaging',
    },
  ],
  whenEmpty: 'hide',
};

/** Fills the gaps. */
export function readConditionSummaryOptions(
  options: Partial<ConditionSummaryOptions> = {},
): ConditionSummaryOptions {
  return { ...CONDITION_SUMMARY_DEFAULTS, ...options };
}
