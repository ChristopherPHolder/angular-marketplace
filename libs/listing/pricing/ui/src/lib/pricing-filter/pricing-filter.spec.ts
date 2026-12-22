import { outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PricingFilter } from '../pricing-filter/pricing-filter';

describe(PricingFilter, () => {
  it('narrows down to one, and back to all', async () => {
    const valueChange = mountPricingFilter();

    await userEvent.click(
      await screen.findByRole('radio', { name: 'In review' }),
    );
    await userEvent.click(screen.getByRole('radio', { name: 'All' }));

    expect(valueChange.mock.calls).toEqual([['review'], ['']]);
  });

  function mountPricingFilter() {
    const valueChange = vi.fn<(value: string) => void>();
    TestBed.createComponent(PricingFilter, {
      bindings: [outputBinding('valueChange', valueChange)],
    });
    return valueChange;
  }
});
