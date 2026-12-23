import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { Offer } from '@marketplace/entities/offer/model';
import {
  OfferRepositoryFake,
  offerMother,
} from '@marketplace/entities/offer/testing';
import { provideOffersReceivedFakes } from '@marketplace/selling/offers-received/testing';
import { AnswerAnOfferPage } from './answer-an-offer-page';

const euros = (amount: number) => ({ amount, currency: 'EUR' });
const offer = offerMother.build({
  id: 'demo:1',
  status: 'open',
  listingId: 'demo:1',
  buyerName: 'Ada Field',
  amount: euros(400),
  askingPrice: euros(500),
  counterAmount: undefined,
  expiresAt: new Date(Date.now() + 86_400_000).toISOString(),
});

describe(AnswerAnOfferPage, () => {
  it('accepts it', async () => {
    const fake = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Accept €400.00' }),
    );

    expect(await screen.findByText(/You agreed/)).toBeInstanceOf(HTMLElement);
    expect(fake.getOffers()).toMatchObject([{ status: 'accepted' }]);
  });

  it('asks for a price in the middle', async () => {
    const fake = openPage();
    await askForMore();

    await userEvent.click(
      await screen.findByRole('button', { name: /Meet in the middle/ }),
    );
    await userEvent.click(
      screen.getByRole('button', { name: 'Ask for this price' }),
    );

    expect(await screen.findByText('Now it is their turn.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(fake.getOffers()).toMatchObject([
      { status: 'countered', counterAmount: euros(450) },
    ]);
  });

  it('refuses a price that makes no sense', async () => {
    const fake = openPage();
    await askForMore();

    await userEvent.type(await screen.findByLabelText(/You ask for/), '300');
    await userEvent.click(
      screen.getByRole('button', { name: 'Ask for this price' }),
    );

    expect(
      await screen.findByText('They offer that already. Accept it.'),
    ).toBeInstanceOf(HTMLElement);
    expect(fake.getOffers()).toMatchObject([{ status: 'open' }]);
  });

  it('says when somebody else offers more', async () => {
    openPage([offer, { ...offer, id: 'demo:2', amount: euros(480) }]);

    expect(await screen.findByText(/Somebody else offers more/)).toBeInstanceOf(
      HTMLElement,
    );
  });

  const askForMore = async () =>
    userEvent.click(
      await screen.findByRole('button', { name: 'Ask for more' }),
    );

  function openPage(offers: readonly Offer[] = [offer]) {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideOffersReceivedFakes({ offers }),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: 'demo:1' })) },
        },
      ],
    });
    TestBed.createComponent(AnswerAnOfferPage);
    return TestBed.inject(OfferRepositoryFake);
  }
});
