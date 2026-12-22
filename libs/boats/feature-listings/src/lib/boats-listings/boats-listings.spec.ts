import { TestBed } from '@angular/core/testing';
import { BagStore } from '@marketplace/payments/data-access';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { BoatsListings } from './boats-listings';

describe(BoatsListings, () => {
  it('adds the chosen boat to the bag', async () => {
    const { bag, clickAddToBag } = mountBoatsListings();

    await clickAddToBag('Sea Lark');

    expect(bag.items()).toEqual([
      expect.objectContaining({ name: 'Sea Lark' }),
    ]);
  });

  function mountBoatsListings() {
    TestBed.createComponent(BoatsListings);
    return {
      bag: TestBed.inject(BagStore),
      clickAddToBag: async (name: string) => {
        const card = await screen.findByRole('article', { name });
        await userEvent.click(
          within(card).getByRole('button', { name: 'Add to bag' }),
        );
      },
    };
  }
});
