import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { sellerMother } from '@marketplace/entities/seller/testing';
import { SellerGlance } from './seller-glance';

describe(SellerGlance, () => {
  it('counts what this seller has, and nobody else’s', async () => {
    const own = { sellerId: 'demo:kicks' };
    const [first, ...others] = [
      { ...own, status: 'live' },
      { ...own, status: 'live' },
      { ...own, status: 'rejected' },
      { sellerId: 'demo:other', status: 'rejected' },
    ] as const;
    mountGlance([first, ...others].map((one) => listingMother.build(one)));

    const live = await screen.findByText('Live now');
    const rejected = screen.getByText('Rejected before');

    expect(live.nextElementSibling?.textContent).toBe('2');
    expect(rejected.nextElementSibling?.textContent).toBe('1');
    expect(screen.getByText('New here')).toBeInstanceOf(HTMLElement);
  });

  function mountGlance(listings: ReturnType<typeof listingMother.list>) {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const seller = sellerMother.build({ id: 'demo:kicks', sales: 2 });
    TestBed.createComponent(SellerGlance, {
      bindings: [
        inputBinding('seller', () => seller),
        inputBinding('listings', () => listings),
      ],
    });
  }
});
