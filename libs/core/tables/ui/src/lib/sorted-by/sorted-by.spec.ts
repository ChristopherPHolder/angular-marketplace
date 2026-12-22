import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { SortHeader, Table } from '@marketplace/design-system/table';
import { SortedBy } from './sorted-by';

describe(SortedBy, () => {
  it('shows the order it was given', async () => {
    mountPrices('-price');

    await expect
      .poll(() => screen.getByRole('columnheader').ariaSort)
      .toBe('descending');
  });

  it('says the order somebody chose in one word', async () => {
    const { readSort } = mountPrices('');

    await userEvent.click(screen.getByRole('button', { name: 'Price' }));
    expect(readSort()).toBe('price');

    await userEvent.click(screen.getByRole('button', { name: 'Price' }));
    expect(readSort()).toBe('-price');
  });

  function mountPrices(sort: string) {
    const { componentInstance } = TestBed.createComponent(Prices);
    componentInstance.sort.set(sort);
    TestBed.tick();
    return { readSort: () => componentInstance.sort() };
  }

  @Component({
    imports: [SortHeader, SortedBy, Table],
    template: `<table dsTable [(coreSortedBy)]="sort">
      <thead>
        <tr>
          <th dsSortHeader="price">Price</th>
        </tr>
      </thead>
    </table>`,
  })
  class Prices {
    readonly sort = signal('');
  }
});
