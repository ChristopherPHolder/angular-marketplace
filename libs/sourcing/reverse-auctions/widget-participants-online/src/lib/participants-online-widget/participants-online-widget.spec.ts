import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  BidRepositoryFake,
  bidMother,
} from '@marketplace/entities/bid/testing';
import {
  ReverseAuctionsSeed,
  provideReverseAuctionsFakes,
} from '@marketplace/sourcing/reverse-auctions/testing';
import { ParticipantsOnlineWidget } from '../participants-online-widget/participants-online-widget';

describe(ParticipantsOnlineWidget, () => {
  it('names the groups and what they come to', async () => {
    mountParticipantsOnline();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountParticipantsOnline({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountParticipantsOnline({
      seed: { bids: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nobody has bid yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountParticipantsOnline({ seed: { bids: [] } });

    const words = await screen.findByText('Nobody has bid yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountParticipantsOnline({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountParticipantsOnline({
    seed = { bids: bidMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ReverseAuctionsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideReverseAuctionsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(BidRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ParticipantsOnlineWidget);
    return repository;
  }
});
