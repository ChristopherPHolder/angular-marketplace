import { outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PaymentsFilter } from '../payments-filter/payments-filter';

describe(PaymentsFilter, () => {
  it('narrows down to one, and back to all', async () => {
    const valueChange = mountPaymentsFilter();

    await userEvent.click(
      await screen.findByRole('radio', { name: 'Reserved' }),
    );
    await userEvent.click(screen.getByRole('radio', { name: 'All' }));

    expect(valueChange.mock.calls).toEqual([['authorized'], ['']]);
  });

  function mountPaymentsFilter() {
    const valueChange = vi.fn<(value: string) => void>();
    TestBed.createComponent(PaymentsFilter, {
      bindings: [outputBinding('valueChange', valueChange)],
    });
    return valueChange;
  }
});
