import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideWidget } from '@marketplace/core/widgets/util';
import { Offer } from '@marketplace/entities/offer/model';
import { offerMother } from '@marketplace/entities/offer/testing';
import { provideOffersReceivedFakes } from '@marketplace/selling/offers-received/testing';
import { NewOffersWidget } from './new-offers-widget';

describe(NewOffersWidget, () => {
  it('starts with the one that runs out first', async () => {
    mountOffers([offer('Sofa', 40), offer('Lamp', 5)]);

    const [first] = await screen.findAllByRole('link');

    expect(first.textContent).toContain('Lamp');
    expect(screen.getAllByText('20% below your price')).toHaveLength(2);
    expect(screen.getByText('Within a day')).toBeInstanceOf(HTMLElement);
  });

  it('leads to all when there are more', async () => {
    mountOffers([offer('Sofa', 40), offer('Lamp', 5)], { most: 1 });

    expect(
      await screen.findByRole('link', { name: 'See all 2' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('is content when all are answered', async () => {
    mountOffers([]);

    expect(await screen.findByText('Every offer has an answer')).toBeInstanceOf(
      HTMLElement,
    );
  });

  const offer = (listingName: string, hours: number): Offer =>
    offerMother.build({
      id: `demo:${listingName}`,
      status: 'open',
      listingName,
      amount: { amount: 80, currency: 'EUR' },
      askingPrice: { amount: 100, currency: 'EUR' },
      expiresAt: new Date(Date.now() + hours * 3_600_000).toISOString(),
    });

  function mountOffers(offers: readonly Offer[], options = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideOffersReceivedFakes({ offers }),
        provideWidget({ options, context: {} }),
      ],
    });
    TestBed.createComponent(NewOffersWidget);
  }
});
