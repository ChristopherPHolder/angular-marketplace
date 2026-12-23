import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  AuctionSaleRepositoryFake,
  auctionSaleMother,
} from '@marketplace/entities/auction-sale/testing';
import {
  SalesSeed,
  provideSalesFakes,
} from '@marketplace/saleroom/sales/testing';
import { SaleCountdownWidget } from '../sale-countdown-widget/sale-countdown-widget';

describe(SaleCountdownWidget, () => {
  it('counts down to the next one', async () => {
    mountSaleCountdown();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountSaleCountdown({
      seed: { auctionSales: [] },
      options: { whenEmpty: 'say' },
    });

    expect(await screen.findByText('No sale is planned')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountSaleCountdown({
      seed: { auctionSales: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No sale is planned');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountSaleCountdown({ seed: { auctionSales: [] } });

    const words = await screen.findByText('No sale is planned');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountSaleCountdown({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountSaleCountdown({
    seed = {
      auctionSales: [
        auctionSaleMother.build({
          id: 'demo:1',
          startsAt: '2030-05-04T10:00:00Z',
        }),
      ],
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SalesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSalesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(AuctionSaleRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(SaleCountdownWidget);
    return repository;
  }
});
