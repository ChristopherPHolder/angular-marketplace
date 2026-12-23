import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideResaleFakes } from '@marketplace/venues/resale/testing';
import { OfferMyTicketPage } from '../offer-my-ticket-page/offer-my-ticket-page';

describe(OfferMyTicketPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Offer it' }),
    );

    expect(
      await screen.findByText(
        'It is on offer. We tell you when somebody buys it.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'venues/resale/offer-my-ticket' } },
    ]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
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
        provideResaleFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(OfferMyTicketPage);
    return api;
  }
});
