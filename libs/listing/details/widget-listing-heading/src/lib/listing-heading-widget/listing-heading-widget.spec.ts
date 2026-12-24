import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import {
  apartment,
  createApartmentValues,
  provideFieldRegistryFake,
} from '@marketplace/core/catalog/testing';
import { useMarket } from '@marketplace/core/configuration/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import { sellerMother } from '@marketplace/entities/seller/testing';
import { provideDetailsFakes } from '@marketplace/listing/details/testing';
import { ListingHeadingWidget } from './listing-heading-widget';

const listing = listingMother.build({
  id: 'demo:1',
  type: 'apartment',
  status: 'live',
  title: 'Harbour loft',
  sellerId: 'demo:4',
  views: 143,
  price: { amount: 65000, currency: 'USD' },
  attributes: createApartmentValues(),
});
const seller = sellerMother.build({ id: 'demo:4', kind: 'professional' });

describe(ListingHeadingWidget, () => {
  it('is the heading of the page, with who sells it and how often it was seen', async () => {
    mountWidget({ options: { account: true, views: true } });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Harbour loft' }),
    ).toBeInstanceOf(HTMLElement);
    expect(await screen.findByText('Professional')).toBeInstanceOf(HTMLElement);
    expect(screen.getByText('Seen 143 times')).toBeInstanceOf(HTMLElement);
  });

  it('says only the name without these', async () => {
    mountWidget();

    await screen.findByRole('heading', { level: 1 });
    expect(screen.queryByText(/Seen/)).toBeNull();
  });

  it('needs a page that is about one', async () => {
    mountWidget({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  function mountWidget(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideDetailsFakes({ listings: [listing], sellers: [seller] }),
        provideRouter([{ path: '**', children: [] }]),
        provideFieldRegistryFake(),
        provideActionsFake(),
      ],
    });
    useMarket({
      market: 'wheels',
      catalog: { apartment },
      selling: { currencies: ['EUR', 'USD'] },
    });
    TestBed.createComponent(ListingHeadingWidget);
  }
});
