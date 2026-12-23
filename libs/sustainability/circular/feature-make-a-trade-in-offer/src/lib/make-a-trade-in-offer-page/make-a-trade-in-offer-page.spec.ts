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
import { provideCircularFakes } from '@marketplace/sustainability/circular/testing';
import { MakeATradeInOfferPage } from '../make-a-trade-in-offer-page/make-a-trade-in-offer-page';

describe(MakeATradeInOfferPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Customer name': 'Harbour',
      'What they bring back': 'Harbour',
      'Credit offered': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the offer' }),
    );

    expect(await screen.findByText('The offer is sent.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      {
        body: {
          kind: 'sustainability/circular/make-a-trade-in-offer',
          about: 'demo:4',
        },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the offer' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({
      'Customer name': 'Harbour',
      'What they bring back': 'Harbour',
      'Credit offered': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the offer' }),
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
        provideCircularFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(MakeATradeInOfferPage, {
      bindings: [inputBinding('orderId', () => 'demo:4')],
    });
    return api;
  }
});
