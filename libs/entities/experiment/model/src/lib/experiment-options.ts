/** One of a few answers. The label is in English, for the `text` pipe. */
export interface ExperimentOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type ExperimentStatus = 'draft' | 'running' | 'paused' | 'finished';

/** In the order things usually go. */
export const EXPERIMENT_STATUSES: readonly ExperimentOption<ExperimentStatus>[] =
  [
    { value: 'draft', label: 'Draft', tone: 'neutral' },
    { value: 'running', label: 'Running', tone: 'primary' },
    { value: 'paused', label: 'Paused', tone: 'warning' },
    { value: 'finished', label: 'Finished', tone: 'success' },
  ];

/** How to show an answer: `experimentOption(EXPERIMENT_STATUSES, experiment.status)`. */
export function experimentOption<Value extends string>(
  options: readonly ExperimentOption<Value>[],
  value: Value,
): ExperimentOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
