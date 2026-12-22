/** Something a list can be narrowed down by. */
export interface ListFilter {
  /** As in the address and in the request: `status`. */
  readonly name: string;
  readonly label: string;
  /** To pick one from. Without them it asks from where to where. */
  readonly options?: readonly ListFilterOption[];
  /** What most people narrow down by first, so its few options are all in sight. */
  readonly isMain?: boolean;
  /** What is between the two ends of a range. Numbers unless it says so. */
  readonly range?: 'number' | 'date';
  /** Behind the numbers of a range, such as `km`. */
  readonly unit?: string;
}

export interface ListFilterOption {
  readonly value: string;
  readonly label: string;
}

/** By name. An empty text means anything. */
export type FilterChoices = Readonly<Record<string, string>>;

const BETWEEN = '..';

/** `100..500`, `100..` or `..500`. Empty when neither end is there. */
export const rangeOf = (from: string, to: string): string =>
  from || to ? `${from}${BETWEEN}${to}` : '';

/** Both ends of a range, empty where it is open. */
export function endsOf(range: string): readonly [from: string, to: string] {
  const [from = '', to = ''] = range.split(BETWEEN);
  return [from, to];
}
