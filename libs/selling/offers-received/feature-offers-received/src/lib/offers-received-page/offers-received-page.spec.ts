import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Offer } from '@marketplace/entities/offer/model';
import {
  OfferRepositoryFake,
  offerMother,
} from '@marketplace/entities/offer/testing';
import { provideOffersReceivedFakes } from '@marketplace/selling/offers-received/testing';
import { OffersReceivedPage } from './offers-received-page';

describe(OffersReceivedPage, () => {
  it('puts offers for the same thing together, the best at the top', async () => {
    openPage([offer('demo:1', 400), offer('demo:2', 450)]);

    const [best, other] = within(
      (await screen.findByRole('link', { name: 'Sofa' })).closest(
        'selling-offers-on-listing',
      ) as HTMLElement,
    ).getAllByRole('listitem');

    expect(within(best).getByText('€450.00')).toBeInstanceOf(HTMLElement);
    expect(within(best).getByText('Best offer')).toBeInstanceOf(HTMLElement);
    expect(within(other).queryByText('Best offer')).toBeNull();
  });

  it('shows only what waits for an answer', async () => {
    openPage([offer('demo:1', 400), offer('demo:2', 450, 'declined')]);
    await screen.findByText('€450.00');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Your turn 1' }),
    );

    await expect.poll(() => screen.queryByText('€450.00')).toBeNull();
    expect(screen.getByRole('link', { name: 'Answer' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be loaded again after it failed', async () => {
    const fake = openPage([offer('demo:1', 400)], 500);
    await screen.findByText('We couldn’t load the offers');

    fake.refuse();
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }));

    expect(await screen.findByText('€400.00')).toBeInstanceOf(HTMLElement);
  });

  const offer = (
    id: string,
    amount: number,
    status: Offer['status'] = 'open',
  ): Offer =>
    offerMother.build({
      id,
      status,
      listingId: 'demo:7',
      listingName: 'Sofa',
      amount: { amount, currency: 'EUR' },
      askingPrice: { amount: 500, currency: 'EUR' },
      expiresAt: new Date(Date.now() + 86_400_000).toISOString(),
    });

  function openPage(offers: readonly Offer[], refusal?: number) {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideOffersReceivedFakes({ offers })],
    });
    const fake = TestBed.inject(OfferRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(OffersReceivedPage);
    return fake;
  }
});
