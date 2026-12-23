import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  AuctionSaleRepositoryFake,
  auctionSaleMother,
} from '@marketplace/entities/auction-sale/testing';
import {
  ReverseAuctionsSeed,
  provideReverseAuctionsFakes,
} from '@marketplace/sourcing/reverse-auctions/testing';
import { AuctionClockWidget } from '../auction-clock-widget/auction-clock-widget';

describe(AuctionClockWidget, () => {
  it('counts down to the next one', async () => {
    mountAuctionClock();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountAuctionClock({
      seed: { auctionSales: [] },
      options: { whenEmpty: 'say' },
    });

    expect(await screen.findByText('No auction is planned')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountAuctionClock({
      seed: { auctionSales: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No auction is planned');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountAuctionClock({ seed: { auctionSales: [] } });

    const words = await screen.findByText('No auction is planned');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountAuctionClock({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountAuctionClock({
    seed = {
      auctionSales: [
        auctionSaleMother.build({
          id: 'demo:1',
          status: 'planned',
          startsAt: '2030-05-04T10:00:00Z',
        }),
      ],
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
    const repository = TestBed.inject(AuctionSaleRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(AuctionClockWidget);
    return repository;
  }
});
