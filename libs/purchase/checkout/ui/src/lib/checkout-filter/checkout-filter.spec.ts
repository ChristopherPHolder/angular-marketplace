import { outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { CheckoutFilter } from '../checkout-filter/checkout-filter';

describe(CheckoutFilter, () => {
  it('narrows down to one, and back to all', async () => {
    const valueChange = mountCheckoutFilter();

    await userEvent.click(await screen.findByRole('radio', { name: 'Paid' }));
    await userEvent.click(screen.getByRole('radio', { name: 'All' }));

    expect(valueChange.mock.calls).toEqual([['paid'], ['']]);
  });

  function mountCheckoutFilter() {
    const valueChange = vi.fn<(value: string) => void>();
    TestBed.createComponent(CheckoutFilter, {
      bindings: [outputBinding('valueChange', valueChange)],
    });
    return valueChange;
  }
});
