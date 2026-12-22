import { outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { CustomersFilter } from '../customers-filter/customers-filter';

describe(CustomersFilter, () => {
  it('narrows down to one, and back to all', async () => {
    const valueChange = mountCustomersFilter();

    await userEvent.click(await screen.findByRole('radio', { name: 'Sales' }));
    await userEvent.click(screen.getByRole('radio', { name: 'All' }));

    expect(valueChange.mock.calls).toEqual([['sales'], ['']]);
  });

  function mountCustomersFilter() {
    const valueChange = vi.fn<(value: string) => void>();
    TestBed.createComponent(CustomersFilter, {
      bindings: [outputBinding('valueChange', valueChange)],
    });
    return valueChange;
  }
});
