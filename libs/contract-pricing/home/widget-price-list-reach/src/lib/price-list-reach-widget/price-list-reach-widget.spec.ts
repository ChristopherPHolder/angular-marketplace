import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  HomeSeed,
  provideHomeFakes,
} from '@marketplace/contract-pricing/home/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PriceListRepositoryFake,
  priceListMother,
} from '@marketplace/entities/price-list/testing';
import { PriceListReachWidget } from '../price-list-reach-widget/price-list-reach-widget';

describe(PriceListReachWidget, () => {
  it('names the groups and what they come to', async () => {
    mountPriceListReach();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountPriceListReach({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountPriceListReach({
      seed: { priceLists: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('There are no price lists');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountPriceListReach({ seed: { priceLists: [] } });

    const words = await screen.findByText('There are no price lists');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountPriceListReach({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountPriceListReach({
    seed = { priceLists: priceListMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: HomeSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideHomeFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PriceListRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(PriceListReachWidget);
    return repository;
  }
});
