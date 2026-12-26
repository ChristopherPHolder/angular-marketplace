import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { Notifications } from '@marketplace/core/notifications/util';
import { Offer } from '@marketplace/entities/offer/model';
import {
  OfferRepositoryFake,
  offerMother,
} from '@marketplace/entities/offer/testing';
import { provideOffersFakes } from '@marketplace/purchase/offers/testing';
import { OfferPage } from './offer-page';

const euros = (amount: number) => ({ amount, currency: 'EUR' });
const open = offerMother.build({
  id: 'demo:1',
  status: 'open',
  amount: euros(400),
  counterAmount: undefined,
  expiresAt: new Date(Date.now() + 86_400_000).toISOString(),
});
const countered: Offer = {
  ...open,
  status: 'countered',
  counterAmount: euros(450),
};

describe(OfferPage, () => {
  it('takes what the seller asks for, and leads to the checkout', async () => {
    openPage(countered);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Take it for €450' }),
    );

    const pay = await screen.findByRole('link', { name: 'Pay €450' });
    await expect
      .poll(() => pay.getAttribute('href'))
      .toBe('/wheels/purchase/checkout?offerId=demo:1');
    expect(screen.getByText('You took it for €450')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('asks once more before it says no', async () => {
    const fake = openPage(countered);

    await userEvent.click(
      await screen.findByRole('button', { name: 'No, thanks' }),
    );
    expect(fake.all()).toMatchObject([{ status: 'countered' }]);
    await userEvent.click(
      await screen.findByRole('button', { name: 'Yes, go on' }),
    );

    expect(await screen.findByText('You said no')).toBeInstanceOf(HTMLElement);
    expect(fake.all()).toMatchObject([{ status: 'declined' }]);
  });

  it('shows the answer as soon as the seller gives it', async () => {
    const fake = openPage(open);
    await screen.findByText('The seller has two days to answer.');

    fake.set([countered]);
    const told = TestBed.inject(Notifications);
    told.push({
      topic: 'offer.countered',
      about: 'demo:1',
      text: 'There is a counter-offer',
    });

    expect(
      await screen.findByText('The seller would take €450'),
    ).toBeInstanceOf(HTMLElement);
    expect(told.open()).toMatchObject([{ show: 'inbox' }]);
  });

  function openPage(offer: Offer) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideOffersFakes({ offers: [offer] }),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: 'demo:1' })) },
        },
      ],
    });
    TestBed.createComponent(OfferPage);
    return TestBed.inject(OfferRepositoryFake);
  }
});
