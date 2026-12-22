import { outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { GiftCardsFilter } from '../gift-cards-filter/gift-cards-filter';

describe(GiftCardsFilter, () => {
  it('narrows down to one, and back to all', async () => {
    const valueChange = mountGiftCardsFilter();

    await userEvent.click(
      await screen.findByRole('radio', { name: 'Reserved' }),
    );
    await userEvent.click(screen.getByRole('radio', { name: 'All' }));

    expect(valueChange.mock.calls).toEqual([['authorized'], ['']]);
  });

  function mountGiftCardsFilter() {
    const valueChange = vi.fn<(value: string) => void>();
    TestBed.createComponent(GiftCardsFilter, {
      bindings: [outputBinding('valueChange', valueChange)],
    });
    return valueChange;
  }
});
