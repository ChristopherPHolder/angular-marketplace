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
import { PriceBoxWidget } from './price-box-widget';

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

describe(PriceBoxWidget, () => {
  it('says which currency it is where there are several, and what a market adds', async () => {
    mountWidget({ options: { attributes: ['heating'] } });

    expect(await screen.findByText('Currency: USD')).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.getByText(/65,000/)).toBeInstanceOf(HTMLElement);
    expect(screen.getAllByRole('listitem').length).toBeGreaterThan(1);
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
    TestBed.createComponent(PriceBoxWidget);
  }
});
