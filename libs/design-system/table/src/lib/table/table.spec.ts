import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { SortHeader } from '../sort-header/sort-header';
import { TableContainer } from '../table-container/table-container';
import { Table, TableSort } from './table';

describe(Table, () => {
  it('sorts up, then down, then no longer', async () => {
    const { sort } = mountTable();
    const price = await screen.findByRole('button', { name: 'Price' });

    await userEvent.click(price);
    expect(sort()).toEqual({ column: 'price', direction: 'ascending' });

    await userEvent.click(price);
    expect(sort()).toEqual({ column: 'price', direction: 'descending' });

    await userEvent.click(price);
    expect(sort()).toBeUndefined();
  });

  it('sorts up again when the column changes', async () => {
    const { sort } = mountTable();
    sort.set({ column: 'price', direction: 'ascending' });

    await userEvent.click(await screen.findByRole('button', { name: 'Name' }));

    expect(sort()).toEqual({ column: 'name', direction: 'ascending' });
  });

  it('says by which column it is sorted', async () => {
    const { sort } = mountTable();

    sort.set({ column: 'price', direction: 'descending' });

    await expect.poll(() => getSortOf('Price')).toBe('descending');
    expect(getSortOf('Name')).toBeNull();
  });

  it('can be scrolled with the keyboard', async () => {
    mountTable();
    const region = await screen.findByRole('region', { name: 'Offers' });

    await userEvent.tab();

    expect(document.activeElement).toBe(region);
    expect(within(region).getAllByRole('row')).toHaveLength(3);
  });
});

@Component({
  imports: [Table, TableContainer, SortHeader],
  template: `
    <ds-table-container label="Offers">
      <table dsTable stacked [(sort)]="sort">
        <thead>
          <tr>
            <th dsSortHeader="name">Name</th>
            <th dsSortHeader="price" data-numeric>Price</th>
          </tr>
        </thead>
        <tbody>
          @for (offer of offers; track offer.name) {
            <tr>
              <th scope="row">{{ offer.name }}</th>
              <td data-label="Price" data-numeric>{{ offer.price }}</td>
            </tr>
          }
        </tbody>
      </table>
    </ds-table-container>
  `,
})
class TableHost {
  readonly sort = signal<TableSort | undefined>(undefined);
  protected readonly offers = [
    { name: 'High top', price: 120 },
    { name: 'Slip-on', price: 60 },
  ];
}

function mountTable() {
  return TestBed.createComponent(TableHost).componentInstance;
}

function getSortOf(name: string) {
  return screen.getByRole('columnheader', { name }).getAttribute('aria-sort');
}
