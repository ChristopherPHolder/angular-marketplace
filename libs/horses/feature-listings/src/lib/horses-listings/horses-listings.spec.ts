import { TestBed } from '@angular/core/testing';
import { BagStore } from '@marketplace/payments/data-access';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { HorsesListings } from './horses-listings';

describe(HorsesListings, () => {
  it('adds the chosen horse to the bag', async () => {
    const { bag, clickAddToBag } = mountHorsesListings();

    await clickAddToBag('Juniper');

    expect(bag.items()).toEqual([expect.objectContaining({ name: 'Juniper' })]);
  });

  function mountHorsesListings() {
    TestBed.createComponent(HorsesListings);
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
