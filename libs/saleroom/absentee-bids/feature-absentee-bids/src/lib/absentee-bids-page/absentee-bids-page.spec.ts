import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { bidTitle } from '@marketplace/entities/bid/model';
import {
  BidRepositoryFake,
  bidMother,
} from '@marketplace/entities/bid/testing';
import {
  AbsenteeBidsSeed,
  provideAbsenteeBidsFakes,
} from '@marketplace/saleroom/absentee-bids/testing';
import { AbsenteeBidsPage } from '../absentee-bids-page/absentee-bids-page';

describe(AbsenteeBidsPage, () => {
  it('shows what there is', async () => {
    const bids = bidMother.list(3, { status: 'leading' });
    await openPage({ bids });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Absentee bids' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(bidTitle(bids[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage(
      { bids: bidMother.list(2, { status: 'leading' }) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const bids = bidMother.list(1, { status: 'leading' });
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

  async function openPage(
    seed: AbsenteeBidsSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideAbsenteeBidsFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: AbsenteeBidsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(BidRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
