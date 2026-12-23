import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PageState } from '@marketplace/core/page-state/util';
import { provideWidget } from '@marketplace/core/widgets/util';
import { Listing, PRICE_PARTS } from '@marketplace/entities/listing/model';
import { listingMother } from '@marketplace/entities/listing/testing';
import { provideInsuranceFakes } from '@marketplace/services/insurance/testing';
import { InsuranceOfferWidget } from './insurance-offer-widget';

describe(InsuranceOfferWidget, () => {
  it('adds the chosen cover to the price of the page, and takes it away', async () => {
    mountWidget({});
    const parts = TestBed.inject(PageState).list(PRICE_PARTS);

    // 1,000 × 9 % less 10 % for the excess.
    await userEvent.click(
      await screen.findByRole('radio', { name: /Comfort.*€81 for a year/s }),
    );
    await expect
      .poll(() => parts().map(({ amount }) => amount.amount))
      .toEqual([81]);
    await userEvent.click(
      screen.getByRole('radio', { name: 'Without insurance' }),
    );

    await expect.poll(() => parts()).toEqual([]);
  });

  it.each([
    { per: 'night' as const },
    { price: { amount: 20, currency: 'EUR' } },
  ])('is not there with %o', async (listing) => {
    const element = mountWidget(listing);

    await expect.poll(() => element.hidden).toBe(true);
  });

  function mountWidget(listing: Partial<Listing>): HTMLElement {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:7' } }),
        provideInsuranceFakes({
          listings: [
            listingMother.build({
              id: 'demo:7',
              price: { amount: 1000, currency: 'EUR' },
              per: 'once',
              attributes: {},
              ...listing,
            }),
          ],
        }),
        provideRouter([]),
      ],
    });
    return TestBed.createComponent(InsuranceOfferWidget).nativeElement;
  }
});
