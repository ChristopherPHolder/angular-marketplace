/** One of a few answers. The label is in English, for the `text` pipe. */
export interface ReleaseOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type ReleaseStatus =
  | 'planned'
  | 'rolling'
  | 'live'
  | 'rolled-back'
  | 'cancelled';

/** In the order things usually go. */
export const RELEASE_STATUSES: readonly ReleaseOption<ReleaseStatus>[] = [
  { value: 'planned', label: 'Planned', tone: 'neutral' },
  { value: 'rolling', label: 'Rolling out', tone: 'primary' },
  { value: 'live', label: 'Live', tone: 'success' },
  { value: 'rolled-back', label: 'Taken back', tone: 'danger' },
  { value: 'cancelled', label: 'Cancelled', tone: 'neutral' },
];

export type ReleaseKind = 'app' | 'rules' | 'content';

export const RELEASE_KIND_OPTIONS: readonly ReleaseOption<ReleaseKind>[] = [
  { value: 'app', label: 'Application', tone: 'primary' },
  { value: 'rules', label: 'Rules', tone: 'warning' },
  { value: 'content', label: 'Content', tone: 'neutral' },
];

/** How to show an answer: `releaseOption(RELEASE_STATUSES, release.status)`. */
export function releaseOption<Value extends string>(
  options: readonly ReleaseOption<Value>[],
  value: Value,
): ReleaseOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
