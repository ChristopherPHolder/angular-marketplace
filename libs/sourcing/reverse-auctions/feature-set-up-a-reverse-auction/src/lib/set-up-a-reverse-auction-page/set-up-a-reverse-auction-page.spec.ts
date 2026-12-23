import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideReverseAuctionsFakes } from '@marketplace/sourcing/reverse-auctions/testing';
import { SetUpAReverseAuctionPage } from '../set-up-a-reverse-auction-page/set-up-a-reverse-auction-page';

describe(SetUpAReverseAuctionPage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    const api = openPage();
    await screen.findByRole('heading', { name: 'Lot' });
    await fillInForm({
      'What is bought': 'Harbour',
      'Starting price': 5,
      'Smallest step down': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Time' });
    await fillInForm({ Day: '2026-04-02', 'Opens at': '10:30' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Schedule it' }),
    );

    expect(
      await screen.findByText('Scheduled. Invite the bidders next.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'sourcing/reverse-auctions/set-up-a-reverse-auction' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('goes back from the review to a step', async () => {
    openPage();
    await screen.findByRole('heading', { name: 'Lot' });
    await fillInForm({
      'What is bought': 'Harbour',
      'Starting price': 5,
      'Smallest step down': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Time' });
    await fillInForm({ Day: '2026-04-02', 'Opens at': '10:30' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change Lot' }),
    );

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Change Lot' }))
      .toBeNull();
    expect(screen.getByRole('heading', { name: 'Lot' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await screen.findByRole('heading', { name: 'Lot' });
    await fillInForm({
      'What is bought': 'Harbour',
      'Starting price': 5,
      'Smallest step down': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Time' });
    await fillInForm({ Day: '2026-04-02', 'Opens at': '10:30' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Schedule it' }),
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
        provideReverseAuctionsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(SetUpAReverseAuctionPage);
    return api;
  }
});
