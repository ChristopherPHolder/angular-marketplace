import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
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
import { AuctionSavingsPage } from '../auction-savings-page/auction-savings-page';

describe(AuctionSavingsPage, () => {
  it('shows the newest', async () => {
    openPage({ auctionSales: [auctionSaleMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          auctionSaleTitle(auctionSaleMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({
      auctionSales: auctionSaleMother.list(3, { status: 'planned' }),
    });

    await expect
      .poll(() =>
        screen
          .getAllByText('Planned')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ auctionSales: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (
        await screen.findAllByText(
          auctionSaleTitle(auctionSaleMother.list(5)[0]),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Reverse auctions/ })
      ).getAttribute('href'),
    ).toBe('/wheels/sourcing/reverse-auctions');
  });

  function openPage(seed: ReverseAuctionsSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideReverseAuctionsFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(AuctionSaleRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(AuctionSavingsPage);
    return fake;
  }
});
