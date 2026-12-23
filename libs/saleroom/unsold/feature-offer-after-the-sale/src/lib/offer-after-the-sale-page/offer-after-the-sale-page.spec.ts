import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideUnsoldFakes } from '@marketplace/saleroom/unsold/testing';
import { OfferAfterTheSalePage } from '../offer-after-the-sale-page/offer-after-the-sale-page';

describe(OfferAfterTheSalePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'Lot number': 5, 'Your price': 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Make the offer' }),
    );

    expect(
      await screen.findByText('The owner is asked. You hear within two days.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: { kind: 'saleroom/unsold/offer-after-the-sale', about: 'demo:4' },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Make the offer' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'Lot number': 5, 'Your price': 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Make the offer' }),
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
        provideUnsoldFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(OfferAfterTheSalePage, {
      bindings: [inputBinding('offerId', () => 'demo:4')],
    });
    return api;
  }
});
