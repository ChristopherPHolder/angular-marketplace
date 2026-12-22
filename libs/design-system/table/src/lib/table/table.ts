import {
  Component,
  ViewEncapsulation,
  booleanAttribute,
  input,
  model,
} from '@angular/core';

export interface TableSort {
  readonly column: string;
  readonly direction: 'ascending' | 'descending';
}

/**
 * The look of a native table. Give numbers `data-numeric`, and cells `data-label` when
 * the table is `stacked`: a narrow `ds-table-container` then shows each row as a card.
 */
@Component({
  // eslint-disable-next-line @angular-eslint/component-selector -- browsers only treat a real <table> as one
  selector: 'table[dsTable]',
  template: '<ng-content />',
  styleUrl: './table.scss',
  // The rows and cells are the consumer's, which scoped styles don't reach.
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'ds-table',
    '[class.ds-table-compact]': 'compact()',
    '[class.ds-table-striped]': 'striped()',
    '[class.ds-table-sticky]': 'stickyHeader()',
    '[class.ds-table-stacked]': 'stacked()',
  },
})
export class Table {
  readonly compact = input(false, { transform: booleanAttribute });
  readonly striped = input(false, { transform: booleanAttribute });
  readonly stickyHeader = input(false, { transform: booleanAttribute });
  readonly stacked = input(false, { transform: booleanAttribute });

  /** Set by the sort headers. Sorting the rows is up to whoever has them. */
  readonly sort = model<TableSort>();
}
