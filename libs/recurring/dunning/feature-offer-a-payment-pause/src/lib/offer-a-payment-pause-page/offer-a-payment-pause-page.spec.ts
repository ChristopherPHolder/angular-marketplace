import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideDunningFakes } from '@marketplace/recurring/dunning/testing';
import { OfferAPaymentPausePage } from '../offer-a-payment-pause-page/offer-a-payment-pause-page';

describe(OfferAPaymentPausePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'Subscription reference': 'Harbour', Months: 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Offer it' }),
    );

    expect(await screen.findByText('The offer is sent.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'recurring/dunning/offer-a-payment-pause' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Offer it' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'Subscription reference': 'Harbour', Months: 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Offer it' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideDunningFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(OfferAPaymentPausePage);
    return api;
  }
});
