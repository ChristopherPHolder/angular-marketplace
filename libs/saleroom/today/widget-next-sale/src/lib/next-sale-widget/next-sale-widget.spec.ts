import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { auctionSaleTitle } from '@marketplace/entities/auction-sale/model';
import {
  AuctionSaleRepositoryFake,
  auctionSaleMother,
} from '@marketplace/entities/auction-sale/testing';
import {
  TodaySeed,
  provideTodayFakes,
} from '@marketplace/saleroom/today/testing';
import { NextSaleWidget } from '../next-sale-widget/next-sale-widget';

const auctionSale = auctionSaleMother.build({
  id: 'demo:1',
  status: 'planned',
});

describe(NextSaleWidget, () => {
  it('leads to all about it', async () => {
    mountNextSale();

    const link = await screen.findByRole('link', { name: 'See the sale' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/undefined/demo:1');
  });

  it('disappears when there is nothing to show', async () => {
    mountNextSale({
      seed: { auctionSales: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No sale is planned');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountNextSale({ seed: { auctionSales: [] } });

    const words = await screen.findByText('No sale is planned');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountNextSale({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountNextSale();

    expect(
      (await screen.findAllByText(auctionSaleTitle(auctionSale))).length,
    ).toBeGreaterThan(0);
  });

  function mountNextSale({
    seed = { auctionSales: [auctionSale] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: TodaySeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideTodayFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(AuctionSaleRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(NextSaleWidget);
    return repository;
  }
});
