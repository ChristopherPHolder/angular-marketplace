import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Page } from '@marketplace/core/api/util';
import {
  ListChange,
  ListState,
  NOTHING_SELECTED,
  TableColumn,
} from '@marketplace/core/tables/util';
import { TableCell } from '../data-table/table-cell';
import { RecordTable } from './record-table';

interface Lamp {
  readonly id: string;
  readonly name: string;
  readonly price: number;
}

interface LampsSetup {
  readonly lamps?: readonly Lamp[];
  readonly total?: number;
  readonly isNarrowed?: boolean;
  readonly hasFailed?: boolean;
  readonly keepAs?: string;
}

const COLUMNS: readonly TableColumn<Lamp>[] = [
  { key: 'name', label: 'Name', value: ({ name }) => name },
  {
    key: 'price',
    label: 'Price',
    value: ({ price }) => price,
    isSortable: true,
  },
];
const LAMPS: readonly Lamp[] = [
  { id: '1', name: 'Lantern', price: 20 },
  { id: '2', name: 'Desk lamp', price: 35 },
];

describe(RecordTable, () => {
  it('draws the cells its page describes', async () => {
    mountLamps();

    await expect(
      screen.findByRole('link', { name: 'Lantern' }),
    ).resolves.toBeInstanceOf(HTMLElement);
  });

  it('asks for another order, and for the next page', async () => {
    const { asked } = mountLamps({ total: 50 });

    await userEvent.click(await screen.findByRole('button', { name: /Price/ }));
    await userEvent.click(screen.getByRole('button', { name: 'Next page' }));

    expect(asked).toEqual([{ sort: 'price' }, { page: 2 }]);
  });

  it('forgets what was chosen when something else is in sight', async () => {
    const { readSelected } = mountLamps({ total: 50 });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Select Lantern' }),
    );
    expect([...readSelected()]).toEqual(['1']);
    expect(screen.getByRole('button', { name: 'Archive' })).toBeInstanceOf(
      HTMLElement,
    );

    await userEvent.click(screen.getByRole('button', { name: 'Next page' }));
    expect([...readSelected()]).toEqual([]);
  });

  it('offers everything again when nothing fits', async () => {
    const { asked } = mountLamps({ lamps: [], isNarrowed: true });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    expect(asked).toEqual(['everything']);
  });

  it('can be tried again when loading failed', async () => {
    const { readRetries } = mountLamps({ hasFailed: true });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Try again' }),
    );

    expect(readRetries()).toBe(1);
  });

  it('leaves out columns somebody switched off, and keeps searches', async () => {
    mountLamps({ keepAs: 'lamps' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Columns and searches' }),
    );

    await userEvent.click(screen.getByRole('checkbox', { name: 'Price' }));

    expect(screen.queryByRole('columnheader', { name: /Price/ })).toBeNull();
    await userEvent.type(
      screen.getByRole('textbox', { name: 'Save this search as' }),
      'Mine{Enter}',
    );
    expect(
      await screen.findByRole('button', { name: 'Delete Mine' }),
    ).toBeTruthy();
  });

  function mountLamps({
    lamps = LAMPS,
    total,
    isNarrowed = false,
    hasFailed = false,
    keepAs = '',
  }: LampsSetup = {}) {
    const asked: (ListChange | string)[] = [];
    const { componentInstance: page } = TestBed.createComponent(Lamps);
    page.state = {
      text: () => '',
      sort: () => '',
      page: () => 1,
      filters: () => ({}),
      isNarrowed: () => isNarrowed,
      pageCount: (all = 0) => Math.ceil(all / 20),
      show: (changes) => asked.push(changes),
      clear: () => asked.push('everything'),
    };
    page.keepAs.set(keepAs);
    page.found.set(
      hasFailed
        ? undefined
        : {
            items: lamps,
            total: total ?? lamps.length,
            page: 1,
            pageSize: 20,
          },
    );
    page.error.set(hasFailed ? new Error('Out of order') : undefined);
    return {
      asked,
      readSelected: () => page.selected(),
      readRetries: () => page.retries,
    };
  }

  @Component({
    imports: [RecordTable, TableCell],
    template: `<core-record-table
      label="Lamps"
      [keepAs]="keepAs()"
      searchLabel="Search in lamps"
      selectable
      [columns]="columns"
      [id]="idOf"
      [rowLabel]="nameOf"
      [state]="state"
      [page]="found()"
      [error]="error()"
      [(selected)]="selected"
      (retry)="retries = retries + 1"
    >
      <button coreBulkActions type="button">Archive</button>
      <ng-template
        coreTableCell="name"
        [coreTableCellOf]="found()?.items ?? []"
        let-lamp
        ><a href="#lamp">{{ lamp.name }}</a></ng-template
      >
    </core-record-table>`,
  })
  class Lamps {
    readonly columns = COLUMNS;
    readonly idOf = ({ id }: Lamp) => id;
    readonly nameOf = ({ name }: Lamp) => name;
    state!: ListState;
    readonly keepAs = signal('');
    readonly found = signal<Page<Lamp> | undefined>(undefined);
    readonly error = signal<unknown>(undefined);
    readonly selected = signal(NOTHING_SELECTED);
    retries = 0;
  }
});
