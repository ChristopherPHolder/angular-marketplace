import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  NOTHING_SELECTED,
  Selection,
  TableColumn,
  TableSort,
} from '@marketplace/core/tables/util';
import { DataTable } from './data-table';
import { TableCell } from './table-cell';

describe(DataTable, () => {
  it('writes values, or draws them with a cell of its own', async () => {
    mountSales();

    await expect
      .poll(readRow('Lamp'))
      .toEqual(['', 'Lamp', '1,200', 'Hidden!']);
  });

  it('asks for another order when a header is pressed', async () => {
    const { sort } = mountSales();

    await userEvent.click(await screen.findByRole('button', { name: /Sold/ }));

    expect(sort()).toEqual({ key: 'sold', direction: 'ascending' });
    await expect
      .poll(() =>
        screen
          .getByRole('columnheader', { name: /Sold/ })
          .getAttribute('aria-sort'),
      )
      .toBe('ascending');
  });

  it('chooses all rows and offers what to do with them', async () => {
    const { selected } = mountSales();
    expect(screen.queryByText('Archive')).toBeNull();

    await userEvent.click(await screen.findByLabelText('Select all'));

    await screen.findByRole('button', { name: 'Archive' });
    expect(screen.getByRole('status').textContent).toContain('3 selected');
    expect([...selected()]).toEqual(['1', '2', '3']);
  });

  it('chooses the rows in between with shift', async () => {
    const { selected } = mountSales();
    const user = userEvent.setup();

    await user.click(await screen.findByLabelText('Select Lamp'));
    await user.keyboard('{Shift>}');
    await user.click(screen.getByLabelText('Select Rug'));

    await expect.poll(() => [...selected()]).toEqual(['1', '2', '3']);
  });

  it('says that there is nothing', async () => {
    const { rows } = mountSales();
    rows.set([]);

    await screen.findByRole('cell', { name: 'No sales yet' });
  });

  function mountSales() {
    const { componentInstance } = TestBed.createComponent(SalesPage);
    return componentInstance;
  }

  function readRow(name: string) {
    return () => {
      const row = screen
        .queryAllByRole('row')
        .find(({ textContent }) => textContent.includes(name));
      return [...(row?.children ?? [])].map((cell) =>
        cell.textContent.trim().replace(/^(Name|Sold|Note)\s*/, ''),
      );
    };
  }
});

interface Sale {
  readonly id: string;
  readonly name: string;
  readonly sold: number;
}

@Component({
  imports: [DataTable, TableCell],
  template: `
    <core-data-table
      label="Sales"
      emptyText="No sales yet"
      selectable
      [columns]="columns"
      [rows]="rows()"
      [id]="id"
      [rowLabel]="nameOf"
      [(sort)]="sort"
      [(selected)]="selected"
    >
      <button coreBulkActions>Archive</button>
      <ng-template coreTableCell="note" [coreTableCellOf]="rows()" let-sale>
        <em>{{ sale.sold > 1000 ? 'Hidden!' : '' }}</em>
      </ng-template>
    </core-data-table>
  `,
})
class SalesPage {
  readonly rows = signal<readonly Sale[]>([
    { id: '1', name: 'Lamp', sold: 1200 },
    { id: '2', name: 'Chair', sold: 9 },
    { id: '3', name: 'Rug', sold: 1 },
  ]);
  readonly sort = signal<TableSort | undefined>(undefined);
  readonly selected = signal<Selection>(NOTHING_SELECTED);
  protected readonly id = ({ id }: Sale) => id;
  protected readonly nameOf = ({ name }: Sale) => name;
  protected readonly columns: readonly TableColumn<Sale>[] = [
    { key: 'name', label: 'Name', value: ({ name }) => name },
    {
      key: 'sold',
      label: 'Sold',
      value: ({ sold }) => sold,
      align: 'end',
      isSortable: true,
    },
    { key: 'note', label: 'Note', value: () => undefined },
  ];
}
