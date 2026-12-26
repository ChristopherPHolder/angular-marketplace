import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Listing } from '@marketplace/entities/listing/model';
import { listingMother } from '@marketplace/entities/listing/testing';
import { Offer } from '@marketplace/entities/offer/model';
import {
  OfferRepositoryFake,
  offerMother,
} from '@marketplace/entities/offer/testing';
import { provideOffersFakes } from '@marketplace/purchase/offers/testing';
import { MakeAnOfferPage } from './make-an-offer-page';

const euros = (amount: number) => ({ amount, currency: 'EUR' });

describe(MakeAnOfferPage, () => {
  it('sends a price somebody picked, with a word to the seller', async () => {
    const fake = await openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: /10% less/ }),
    );
    await userEvent.type(
      screen.getByLabelText(/A word to the seller/),
      'I live around the corner.',
    );
    await userEvent.click(screen.getByRole('button', { name: 'Offer €450' }));

    await expect
      .poll(() => fake.all())
      .toMatchObject([
        {
          listingId: 'demo:4',
          amount: euros(450),
          message: 'I live around the corner.',
        },
      ]);
    await expect
      .poll(() => TestBed.inject(Router).url)
      .toBe(`/wheels/purchase/offers/offer/${fake.all()[0]?.id}`);
  });

  it('refuses more than the price', async () => {
    const fake = await openPage();

    await userEvent.type(await screen.findByLabelText(/You offer/), '600');
    await userEvent.click(
      screen.getByRole('button', { name: 'Send the offer' }),
    );

    expect(await screen.findByText('It costs less than that')).toBeInstanceOf(
      HTMLElement,
    );
    expect(fake.all()).toEqual([]);
  });

  it('leads to the offer that is running instead of a second one', async () => {
    await openPage({
      offers: [
        offerMother.build({
          id: 'demo:9',
          listingId: 'demo:4',
          status: 'countered',
          counterAmount: euros(470),
          expiresAt: new Date(Date.now() + 86_400_000).toISOString(),
        }),
      ],
    });

    expect(
      await screen.findByText('You are talking about €470 already'),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.queryByLabelText(/You offer/)).toBeNull();
  });

  it('says when the price is fixed', async () => {
    await openPage({ listing: { saleMode: 'fixed-price' } });

    expect(
      await screen.findByText('The price of this is fixed'),
    ).toBeInstanceOf(HTMLElement);
  });

  async function openPage({
    offers = [],
    listing = {},
  }: {
    readonly offers?: readonly Offer[];
    readonly listing?: Partial<Listing>;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideOffersFakes({
          offers,
          listings: [
            listingMother.build({
              id: 'demo:4',
              saleMode: 'offers',
              status: 'live',
              price: euros(500),
              ...listing,
            }),
          ],
        }),
        provideRouter([
          { path: 'offer', component: MakeAnOfferPage },
          { path: '**', children: [] },
        ]),
      ],
    });
    await RouterTestingHarness.create('/offer?listingId=demo:4');
    return TestBed.inject(OfferRepositoryFake);
  }
});
