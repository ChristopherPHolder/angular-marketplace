import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { provideWidget } from '@marketplace/core/widgets/util';
import { ListingPer } from '@marketplace/entities/listing/model';
import { listingMother } from '@marketplace/entities/listing/testing';
import { provideRentalFakes } from '@marketplace/services/rentals/testing';
import { RentalPriceWidget } from './rental-price-widget';

describe(RentalPriceWidget, () => {
  it('works out what usual times cost, with the deposit', async () => {
    mountWidget('night');

    const week = await screen.findByRole('row', { name: /A week / });

    // Seven nights for 80, and a fifth of that as a deposit.
    expect(week.textContent).toContain('€560');
    expect(week.textContent).toContain('€112');
  });

  it('counts in months when that is how it is rented', async () => {
    mountWidget('month');

    const half = await screen.findByRole('row', { name: /Half a year/ });

    expect(half.textContent).toContain('€480');
    expect(screen.queryByRole('row', { name: /One night/ })).toBeNull();
  });

  it('is not there for what is only sold', async () => {
    const element = mountWidget('once');

    await expect.poll(() => element.hidden).toBe(true);
  });

  function mountWidget(per: ListingPer): HTMLElement {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:7' } }),
        provideRentalFakes({
          listings: [
            listingMother.build({
              id: 'demo:7',
              per,
              price: { amount: 80, currency: 'EUR' },
            }),
          ],
        }),
      ],
    });
    return TestBed.createComponent(RentalPriceWidget).nativeElement;
  }
});
