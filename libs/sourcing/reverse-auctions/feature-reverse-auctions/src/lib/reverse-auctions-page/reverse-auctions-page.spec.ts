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
import { auctionSaleTitle } from '@marketplace/entities/auction-sale/model';
import {
  AuctionSaleRepositoryFake,
  auctionSaleMother,
} from '@marketplace/entities/auction-sale/testing';
import {
  ReverseAuctionsSeed,
  provideReverseAuctionsFakes,
} from '@marketplace/sourcing/reverse-auctions/testing';
import { ReverseAuctionsPage } from '../reverse-auctions-page/reverse-auctions-page';

describe(ReverseAuctionsPage, () => {
  it('shows what there is', async () => {
    const auctionSales = auctionSaleMother.list(3, {});
    await openPage({ auctionSales });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Reverse auctions',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(auctionSaleTitle(auctionSales[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      auctionSales: [
        auctionSaleMother.build({ id: 'demo:1', name: 'Lantern' }),
        auctionSaleMother.build({ id: 'demo:2', name: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ auctionSales: auctionSaleMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const auctionSales = auctionSaleMother.list(1, {});
    await openPage({ auctionSales }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(AuctionSaleRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(auctionSaleTitle(auctionSales[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({
      auctionSales: auctionSaleMother.list(2, { status: 'planned' }),
    });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Open again (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(AuctionSaleRepositoryFake)
          .getAuctionSales()
          .map(({ status }) => status),
      )
      .toEqual(['open', 'open']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = auctionSaleMother.list(2);
    await openPage(
      {
        auctionSales: [
          { ...first, status: 'planned' },
          { ...second, status: 'open' },
        ],
      },
      '?status=open',
    );

    expect(
      (await screen.findAllByText(auctionSaleTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(auctionSaleTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: ReverseAuctionsSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideReverseAuctionsFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: ReverseAuctionsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(AuctionSaleRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
