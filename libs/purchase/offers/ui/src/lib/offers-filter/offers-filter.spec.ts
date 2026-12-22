import { outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { OffersFilter } from '../offers-filter/offers-filter';

describe(OffersFilter, () => {
  it('narrows down to one, and back to all', async () => {
    const valueChange = mountOffersFilter();

    await userEvent.click(
      await screen.findByRole('radio', { name: 'Counter-offer' }),
    );
    await userEvent.click(screen.getByRole('radio', { name: 'All' }));

    expect(valueChange.mock.calls).toEqual([['countered'], ['']]);
  });

  function mountOffersFilter() {
    const valueChange = vi.fn<(value: string) => void>();
    TestBed.createComponent(OffersFilter, {
      bindings: [outputBinding('valueChange', valueChange)],
    });
    return valueChange;
  }
});
