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
import { InviteBiddersToCompetePage } from '../invite-bidders-to-compete-page/invite-bidders-to-compete-page';

describe(InviteBiddersToCompetePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Auction name': 'Harbour',
      'Supplier e-mail addresses': 'Close to the water, if possible',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send invitations' }),
    );

    expect(
      await screen.findByText('Invited. They confirm before they can bid.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'sourcing/reverse-auctions/invite-bidders-to-compete' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Send invitations' }),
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
      'Auction name': 'Harbour',
      'Supplier e-mail addresses': 'Close to the water, if possible',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send invitations' }),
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
    TestBed.createComponent(InviteBiddersToCompetePage);
    return api;
  }
});
