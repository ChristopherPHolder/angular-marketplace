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
import { LiveLowestBidWidget } from '../live-lowest-bid-widget/live-lowest-bid-widget';

describe(LiveLowestBidWidget, () => {
  it('shows no more than the market wants', async () => {
    mountLiveLowestBid({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(bidMother.list(4).map((one) => one.listingName))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountLiveLowestBid({ label: 'In a tab' });

    await screen.findAllByText(bidMother.list(1)[0].listingName);
    expect(
      screen.queryByRole('heading', { name: 'Lowest bids so far' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountLiveLowestBid({ seed: { bids: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No bid was made yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountLiveLowestBid({ seed: { bids: [] } });

    const words = await screen.findByText('No bid was made yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountLiveLowestBid({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountLiveLowestBid();

    expect(
      (await screen.findAllByText(bidMother.list(1)[0].listingName)).length,
    ).toBeGreaterThan(0);
  });

  function mountLiveLowestBid({
    seed = {
      bids: bidMother.list(4, {
        status: 'leading',
        amount: { amount: 700, currency: 'EUR' },
      }),
    },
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
    TestBed.createComponent(LiveLowestBidWidget);
    return repository;
  }
});
