import { ListRequest } from '@marketplace/core/api/util';
import {
  defineOptions,
  listOf,
  oneOf,
  text,
} from '@marketplace/core/configuration/util';

/** Only those with this value in this field, such as `status` and `paid`. */
const FILTER = defineOptions({
  name: text('status', 'Field'),
  value: text('', 'Value'),
});

export interface RecordFilter {
  readonly name: string;
  readonly value: string;
}

/** What every widget about records asks, besides which kind and its heading. */
export const RECORD_OPTIONS = {
  empty: text('Nothing here yet', 'What to say when there are none'),
  sort: text('', 'Field to order by, with - in front for the last one first'),
  filters: listOf(FILTER, 'Only those with', {
    item: 'Condition {number}',
    add: 'Add a condition',
    remove: 'Remove this condition',
  }),
  mine: text('', 'Field that has to name whoever is signed in'),
  link: text('', 'Page about one of them'),
  whenEmpty: oneOf(['hide', 'say'], 'When there is nothing to show'),
} as const;

/** @param me the id of whoever is signed in */
export function requestFor(
  {
    sort,
    filters,
    mine,
  }: {
    readonly sort: string;
    readonly filters: readonly RecordFilter[];
    readonly mine: string;
  },
  pageSize: number,
  me = '',
): ListRequest {
  return {
    sort: sort || undefined,
    filters: {
      ...Object.fromEntries(filters.map(({ name, value }) => [name, value])),
      ...(mine && { [mine]: me }),
    },
    pageSize,
  };
}
