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
import { WayBackWidget } from './way-back-widget';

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

describe(WayBackWidget, () => {
  it('leads to more like it, each step narrower than the one before', async () => {
    mountWidget({ options: { attributes: ['heating'] } });

    const kind = await screen.findByRole('link', { name: apartment.label });
    expect(kind.getAttribute('href')).toBe(
      '/wheels/search/results?f.type=apartment',
    );
    const last = screen.getAllByRole('link').at(-1);
    expect(last?.getAttribute('href')).toMatch(
      /f\.heating=.*f\.type=apartment/,
    );
    expect(document.querySelector('[aria-current]')?.textContent).toBe(
      'Harbour loft',
    );
  });

  it('shares it where the market wants that', async () => {
    mountWidget({ options: { share: ['facebook'] } });

    const link = await screen.findByRole('link', { name: 'Share on Facebook' });

    expect(link.getAttribute('href')).toContain('facebook.com/sharer');
    expect(screen.queryByRole('link', { name: 'Share on X' })).toBeNull();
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
    TestBed.createComponent(WayBackWidget);
  }
});
