import { Directive, effect, inject, model } from '@angular/core';
import { Table, TableSort } from '@marketplace/design-system/table';

/**
 * Sorts a native table by one word, as addresses and backends write it: `price`
 * for the lowest first, `-price` for the highest.
 * `<table dsTable [(coreSortedBy)]="sort">`
 */
@Directive({ selector: 'table[dsTable][coreSortedBy]' })
export class SortedBy {
  private readonly table = inject(Table);

  readonly sort = model('', { alias: 'coreSortedBy' });

  constructor() {
    effect(() => this.table.sort.set(read(this.sort())));
    this.table.sort.subscribe((sort) => this.sort.set(write(sort)));
  }
}

const read = (sort: string): TableSort | undefined =>
  sort
    ? {
        column: sort.replace('-', ''),
        direction: sort.startsWith('-') ? 'descending' : 'ascending',
      }
    : undefined;

const write = (sort: TableSort | undefined): string =>
  sort ? `${sort.direction === 'descending' ? '-' : ''}${sort.column}` : '';
