import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { bidTitle } from '@marketplace/entities/bid/model';
import {
  BidRepositoryFake,
  bidMother,
} from '@marketplace/entities/bid/testing';
import {
  AuctionsSeed,
  provideAuctionsFakes,
} from '@marketplace/purchase/auctions/testing';
import { MyBidsPage } from '../my-bids-page/my-bids-page';

describe(MyBidsPage, () => {
  it('shows what there is', async () => {
    const bids = bidMother.list(3, {});
    await openPage({ bids });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'My bids' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(bidTitle(bids[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ bids: bidMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const bids = bidMother.list(1, {});
    await openPage({ bids }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(BidRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(bidTitle(bids[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ bids: bidMother.list(2, { status: 'leading' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Withdraw (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(BidRepositoryFake)
          .getBids()
          .map(({ status }) => status),
      )
      .toEqual(['withdrawn', 'withdrawn']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = bidMother.list(2);
    await openPage(
      {
        bids: [
          { ...first, status: 'leading' },
          { ...second, status: 'outbid' },
        ],
      },
      '?status=outbid',
    );

    expect(
      (await screen.findAllByText(bidTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(bidTitle(first))).toEqual([]);
  });

  async function openPage(seed: AuctionsSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideAuctionsFakes(seed),
        provideRouter(
          [{ path: 'page', component: MyBidsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(BidRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
