import { outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { SellersFilter } from '../sellers-filter/sellers-filter';

describe(SellersFilter, () => {
  it('narrows down to one, and back to all', async () => {
    const valueChange = mountSellersFilter();

    await userEvent.click(await screen.findByRole('radio', { name: 'Active' }));
    await userEvent.click(screen.getByRole('radio', { name: 'All' }));

    expect(valueChange.mock.calls).toEqual([['active'], ['']]);
  });

  function mountSellersFilter() {
    const valueChange = vi.fn<(value: string) => void>();
    TestBed.createComponent(SellersFilter, {
      bindings: [outputBinding('valueChange', valueChange)],
    });
    return valueChange;
  }
});
