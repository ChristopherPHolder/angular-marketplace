/** One of a few answers. The label is in English, for the `text` pipe. */
export interface LiveShowOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type LiveShowStatus = 'scheduled' | 'live' | 'ended' | 'cancelled';

/** In the order things usually go. */
export const LIVE_SHOW_STATUSES: readonly LiveShowOption<LiveShowStatus>[] = [
  { value: 'scheduled', label: 'Announced', tone: 'neutral' },
  { value: 'live', label: 'Live now', tone: 'danger' },
  { value: 'ended', label: 'Ended', tone: 'neutral' },
  { value: 'cancelled', label: 'Cancelled', tone: 'neutral' },
];

/** How to show an answer: `liveShowOption(LIVE_SHOW_STATUSES, liveShow.status)`. */
export function liveShowOption<Value extends string>(
  options: readonly LiveShowOption<Value>[],
  value: Value,
): LiveShowOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
