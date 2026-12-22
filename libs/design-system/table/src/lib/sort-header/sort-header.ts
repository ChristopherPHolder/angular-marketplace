import { Component, computed, inject, input } from '@angular/core';
import { Table } from '../table/table';

/** A column header that sorts by it: up, down, then no longer. */
@Component({
  // eslint-disable-next-line @angular-eslint/component-selector -- only a real <th> can head a column
  selector: 'th[dsSortHeader]',
  template: `
    <button type="button" (click)="change()">
      <ng-content />
      <svg viewBox="0 0 16 16" aria-hidden="true" [class]="direction()">
        <path class="up" d="m5 6.5 3-3 3 3" />
        <path class="down" d="m5 9.5 3 3 3-3" />
      </svg>
    </button>
  `,
  styleUrl: './sort-header.scss',
  host: { scope: 'col', '[attr.aria-sort]': 'direction()' },
})
export class SortHeader {
  private readonly table = inject(Table);

  /** The column's name in the table's `sort`. */
  readonly column = input.required<string>({ alias: 'dsSortHeader' });

  protected readonly direction = computed(() => {
    const sort = this.table.sort();
    return sort?.column === this.column() ? sort.direction : null;
  });

  protected change(): void {
    const column = this.column();
    const direction = this.direction();
    this.table.sort.set(
      direction === 'descending'
        ? undefined
        : { column, direction: direction ? 'descending' : 'ascending' },
    );
  }
}
