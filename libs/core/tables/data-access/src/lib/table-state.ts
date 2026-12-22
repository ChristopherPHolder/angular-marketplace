import { Signal, computed, signal } from '@angular/core';
import {
  NOTHING_SELECTED,
  Selection,
  TableColumn,
  TableSort,
  pageAt,
  sortRows,
} from '@marketplace/core/tables/util';

export interface TableOptions<T> {
  /** Every row, or with `total` the rows of the current page. */
  readonly rows: Signal<readonly T[]>;
  readonly columns: readonly TableColumn<T>[];
  readonly id: (row: T) => string;
  readonly pageSize?: number;
  readonly sort?: TableSort;
  readonly language?: Signal<string>;
  /** For tables too long to load: the backend sorts and gives one page. */
  readonly total?: Signal<number>;
}

/** Sorting, paging and choosing rows, for one table on one page. */
export class TableState<T> {
  private readonly askedSort = signal<TableSort | undefined>(undefined);
  private readonly askedPage = signal(1);
  private readonly chosen = signal(NOTHING_SELECTED);
  private readonly size: number;

  readonly columns: readonly TableColumn<T>[];
  readonly id: (row: T) => string;
  readonly sort = this.askedSort.asReadonly();

  /** Only what still exists, so a bulk action never touches a row that is gone. */
  readonly selected: Signal<Selection> = computed(() => {
    const chosen = this.chosen();
    if (this.options.total) return chosen;
    const known = new Set(this.options.rows().map(this.options.id));
    return new Set([...chosen].filter((id) => known.has(id)));
  });

  readonly page = computed(() => {
    const { rows, total } = this.options;
    return pageAt(this.askedPage(), this.size, total?.() ?? rows().length);
  });

  /** The rows to show now. */
  readonly rows = computed<readonly T[]>(() => {
    const { rows, total, language } = this.options;
    if (total) return rows();
    const { first, last } = this.page();
    return sortRows(rows(), this.columns, this.sort(), language?.()).slice(
      Math.max(0, first - 1),
      last,
    );
  });

  constructor(private readonly options: TableOptions<T>) {
    this.columns = options.columns;
    this.id = options.id;
    this.size = options.pageSize ?? 20;
    this.askedSort.set(options.sort);
  }

  /** Another order starts on the first page, where the top of it is. */
  sortBy(sort: TableSort | undefined): void {
    this.askedSort.set(sort);
    this.askedPage.set(1);
  }

  goToPage(page: number): void {
    this.askedPage.set(page);
  }

  select(selection: Selection): void {
    this.chosen.set(selection);
  }

  clearSelection(): void {
    this.chosen.set(NOTHING_SELECTED);
  }
}

/** `readonly table = tableState({ rows, columns, id: ({ id }) => id })` */
export function tableState<T>(options: TableOptions<T>): TableState<T> {
  return new TableState(options);
}
