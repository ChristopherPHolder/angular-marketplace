import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  BidRepositoryFake,
  bidMother,
} from '@marketplace/entities/bid/testing';
import {
  AuctionsSeed,
  provideAuctionsFakes,
} from '@marketplace/purchase/auctions/testing';
import { BidHistoryOptions } from '../bid-history-options';
import { BidHistorySettings } from '../bid-history-settings/bid-history-settings';
import { BidHistoryWidget } from '../bid-history-widget/bid-history-widget';

describe(BidHistoryWidget, () => {
  it('shows no more than the market wants', async () => {
    mountBidHistory({ options: { count: 2 } });

    await screen.findAllByText(bidMother.list(1)[0].listingName);
    expect(screen.queryByText(bidMother.list(3)[2].listingName)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountBidHistory({ label: 'In a tab' });

    await screen.findAllByText(bidMother.list(1)[0].listingName);
    expect(screen.queryByRole('heading', { name: 'Bids so far' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountBidHistory({ seed: { bids: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText(
      'Nobody has bid yet. The first one leads',
    );
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountBidHistory({ seed: { bids: [] } });

    const words = await screen.findByText(
      'Nobody has bid yet. The first one leads',
    );
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountBidHistory({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['rows', 'carousel'])('says what matters as “%s”', async (design) => {
    mountBidHistory({ design });

    expect(
      (await screen.findAllByText(bidMother.list(1)[0].listingName)).length,
    ).toBeGreaterThan(0);
  });

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ Heading: 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ title: 'Something of our own' });
  });

  function mountBidHistory({
    seed = {
      bids: bidMother.list(4, {
        listingId: 'demo:1',
        amount: { amount: 700, currency: 'EUR' },
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: AuctionsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideAuctionsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(BidRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(BidHistoryWidget);
    return repository;
  }

  function mountSettings(options: Partial<BidHistoryOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<BidHistoryOptions>) => void>();
    TestBed.createComponent(BidHistorySettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
