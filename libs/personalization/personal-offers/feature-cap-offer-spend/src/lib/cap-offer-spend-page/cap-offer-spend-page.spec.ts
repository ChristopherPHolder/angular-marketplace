import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { providePersonalOffersFakes } from '@marketplace/personalization/personal-offers/testing';
import { CapOfferSpendPage } from '../cap-offer-spend-page/cap-offer-spend-page';

describe(CapOfferSpendPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'Offer code': 'Harbour', 'Highest total in euro': 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Set the cap' }),
    );

    expect(
      await screen.findByText('The offer stops when the cap is reached.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'personalization/personal-offers/cap-offer-spend' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Set the cap' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'Offer code': 'Harbour', 'Highest total in euro': 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Set the cap' }),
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
        providePersonalOffersFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(CapOfferSpendPage);
    return api;
  }
});
