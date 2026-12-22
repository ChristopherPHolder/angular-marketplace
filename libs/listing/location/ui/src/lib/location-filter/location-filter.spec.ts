import { outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { LocationFilter } from '../location-filter/location-filter';

describe(LocationFilter, () => {
  it('narrows down to one, and back to all', async () => {
    const valueChange = mountLocationFilter();

    await userEvent.click(
      await screen.findByRole('radio', { name: 'Invoices' }),
    );
    await userEvent.click(screen.getByRole('radio', { name: 'All' }));

    expect(valueChange.mock.calls).toEqual([['billing'], ['']]);
  });

  function mountLocationFilter() {
    const valueChange = vi.fn<(value: string) => void>();
    TestBed.createComponent(LocationFilter, {
      bindings: [outputBinding('valueChange', valueChange)],
    });
    return valueChange;
  }
});
