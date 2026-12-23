/** One of a few answers. The label is in English, for the `text` pipe. */
export interface TrainingOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type TrainingStatus = 'open' | 'booked' | 'passed';

/** In the order things usually go. */
export const TRAINING_STATUSES: readonly TrainingOption<TrainingStatus>[] = [
  { value: 'open', label: 'To do', tone: 'warning' },
  { value: 'booked', label: 'Booked', tone: 'primary' },
  { value: 'passed', label: 'Passed', tone: 'success' },
];

export type TrainingTopic = 'safety' | 'sales' | 'driving' | 'law';

export const TRAINING_TOPIC_OPTIONS: readonly TrainingOption<TrainingTopic>[] =
  [
    { value: 'safety', label: 'Safety', tone: 'warning' },
    { value: 'sales', label: 'Sales', tone: 'primary' },
    { value: 'driving', label: 'Driving', tone: 'neutral' },
    { value: 'law', label: 'Rules and law', tone: 'neutral' },
  ];

/** How to show an answer: `trainingOption(TRAINING_STATUSES, training.status)`. */
export function trainingOption<Value extends string>(
  options: readonly TrainingOption<Value>[],
  value: Value,
): TrainingOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
