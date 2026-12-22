import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import {
  ActionsFake,
  provideActionsFake,
} from '@marketplace/core/actions/testing';
import { BidStatus, bidTitle } from '@marketplace/entities/bid/model';
import {
  BidRepositoryFake,
  bidMother,
} from '@marketplace/entities/bid/testing';
import { provideAuctionsFakes } from '@marketplace/purchase/auctions/testing';
import { AuctionPage } from '../auction-page/auction-page';

describe(AuctionPage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect((await screen.findAllByText(bidTitle(ONE))).length).toBeGreaterThan(
      0,
    );
    await expect.poll(() => document.title).toContain(bidTitle(ONE));
  });

  it('says so when it is gone', async () => {
    openPage({ id: 'demo:404' });

    expect(await screen.findByText('This isn’t here any more')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect((await screen.findAllByText(bidTitle(ONE))).length).toBeGreaterThan(
      0,
    );
  });

  it('takes the next step', async () => {
    const fake = openPage({ status: 'leading' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Withdraw' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Yes, go on' }),
    );

    await expect
      .poll(() => fake.getBids())
      .toMatchObject([{ status: 'withdrawn' }]);
  });

  it('offers only what this market can do', async () => {
    openPage({ unavailable: [] });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Go to checkout' }),
    );
    await userEvent.click(screen.getByRole('button', { name: 'More' }));

    expect(TestBed.inject(ActionsFake).ran()).toEqual([
      { name: 'checkout.start', params: { bidId: ONE.id } },
    ]);
  });

  const ONE = bidMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
    status = ONE.status,
    unavailable = [],
  }: {
    readonly id?: string;
    readonly refusal?: number;
    readonly status?: BidStatus;
    readonly unavailable?: readonly string[];
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideAuctionsFakes({ bids: [{ ...ONE, status }] }),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    TestBed.inject(ActionsFake).setUnavailable(...unavailable);
    const fake = TestBed.inject(BidRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(AuctionPage);
    return fake;
  }
});
