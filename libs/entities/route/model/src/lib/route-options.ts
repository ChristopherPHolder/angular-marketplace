/** One of a few answers. The label is in English, for the `text` pipe. */
export interface RouteOption<Value extends string = string> {
  readonly value: Value;
  readonly label: string;
  /** The tone of its badge. */
  readonly tone: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
}

export type RouteStatus = 'planned' | 'driving' | 'finished' | 'cancelled';

/** In the order things usually go. */
export const ROUTE_STATUSES: readonly RouteOption<RouteStatus>[] = [
  { value: 'planned', label: 'Planned', tone: 'neutral' },
  { value: 'driving', label: 'Under way', tone: 'primary' },
  { value: 'finished', label: 'Finished', tone: 'success' },
  { value: 'cancelled', label: 'Cancelled', tone: 'neutral' },
];

export type RouteStopTask = 'deliver' | 'collect';

export const ROUTE_STOP_TASK_OPTIONS: readonly RouteOption<RouteStopTask>[] = [
  { value: 'deliver', label: 'Deliver', tone: 'primary' },
  { value: 'collect', label: 'Collect', tone: 'neutral' },
];

/** How to show an answer: `routeOption(ROUTE_STATUSES, route.status)`. */
export function routeOption<Value extends string>(
  options: readonly RouteOption<Value>[],
  value: Value,
): RouteOption<Value> {
  return (
    options.find((option) => option.value === value) ?? {
      value,
      label: value,
      tone: 'neutral',
    }
  );
}
