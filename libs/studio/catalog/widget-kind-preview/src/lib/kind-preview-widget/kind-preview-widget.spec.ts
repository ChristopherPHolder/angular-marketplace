import { TestBed } from '@angular/core/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideFieldRegistryFake } from '@marketplace/core/catalog/testing';
import {
  ListingRepositoryFake,
  listingMother,
  provideListingRepositoryFake,
} from '@marketplace/entities/listing/testing';
import { provideMarketsFakes } from '@marketplace/studio/markets/testing';
import { CatalogStore } from '@marketplace/studio/catalog/data-access';
import { KindPreviewWidget } from './kind-preview-widget';

describe(KindPreviewWidget, () => {
  it('shows a kind on a real listing', async () => {
    await openWidget(1);

    expect(
      await screen.findByText(/what the newest listing says/),
    ).toBeTruthy();
    await userEvent.click(screen.getByRole('tab', { name: 'Its page' }));

    const page = within(screen.getByRole('tabpanel', { name: 'Its page' }));
    expect(await page.findByText('43')).toBeTruthy();
  });

  it('follows a question the moment it is asked', async () => {
    await openWidget(0);
    expect(await screen.findByText(/made-up answers/)).toBeTruthy();

    TestBed.inject(CatalogStore).change('sneaker', {
      attributes: [{ name: 'weight', label: 'Weight', type: 'number' }],
    });

    expect(await screen.findByLabelText(/Weight/)).toBeTruthy();
  });

  async function openWidget(listings: number) {
    TestBed.configureTestingModule({
      providers: [
        provideMarketsFakes(),
        provideListingRepositoryFake(),
        provideFieldRegistryFake(),
      ],
    });
    TestBed.inject(ListingRepositoryFake).setListings(
      listingMother.list(listings, {
        type: 'sneaker',
        attributes: { size: '43' },
      }),
    );
    TestBed.createComponent(KindPreviewWidget);
    await screen.findByRole('tab', { name: 'Selling' });
  }
});
