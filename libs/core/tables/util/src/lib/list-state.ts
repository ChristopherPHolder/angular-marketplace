import { FilterChoices } from './list-filter';
import { TableSort } from './sorting';

/** What somebody asks of a list. `injectListAddress()` keeps it in the address. */
export interface ListState {
  text(): string;
  /** `price` for the lowest first, `-price` for the highest. */
  sort(): string;
  page(): number;
  filters(): FilterChoices;
  isNarrowed(): boolean;
  pageCount(total?: number): number;
  show(changes: ListChange): void;
  clear(): void;
}

/** Filters by name, and `text`, `sort` or `page`. What is left out stays as it is. */
export type ListChange = Readonly<Record<string, string | number | undefined>>;

/** `-price` as a table shows it. */
export function readTableSort(sort: string): TableSort | undefined {
  if (!sort) return undefined;
  return sort.startsWith('-')
    ? { key: sort.slice(1), direction: 'descending' }
    : { key: sort, direction: 'ascending' };
}

export const writeTableSort = (sort?: TableSort): string =>
  sort ? `${sort.direction === 'descending' ? '-' : ''}${sort.key}` : '';
