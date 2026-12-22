import { outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { SubscriptionsFilter } from '../subscriptions-filter/subscriptions-filter';

describe(SubscriptionsFilter, () => {
  it('narrows down to one, and back to all', async () => {
    const valueChange = mountSubscriptionsFilter();

    await userEvent.click(await screen.findByRole('radio', { name: 'Paid' }));
    await userEvent.click(screen.getByRole('radio', { name: 'All' }));

    expect(valueChange.mock.calls).toEqual([['paid'], ['']]);
  });

  function mountSubscriptionsFilter() {
    const valueChange = vi.fn<(value: string) => void>();
    TestBed.createComponent(SubscriptionsFilter, {
      bindings: [outputBinding('valueChange', valueChange)],
    });
    return valueChange;
  }
});
