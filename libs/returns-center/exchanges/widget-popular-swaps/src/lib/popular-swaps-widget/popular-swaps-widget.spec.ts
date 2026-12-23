import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  ItemRepositoryFake,
  itemMother,
} from '@marketplace/entities/item/testing';
import {
  ExchangesSeed,
  provideExchangesFakes,
} from '@marketplace/returns-center/exchanges/testing';
import { PopularSwapsWidget } from '../popular-swaps-widget/popular-swaps-widget';

const itemsInTest = [
  itemMother.build({ id: 'demo:1', name: 'Runner in 42', completeness: 80 }),
  itemMother.build({ id: 'demo:2', name: 'Blue parka', completeness: 55 }),
  itemMother.build({ id: 'demo:3', name: 'Tall lamp', completeness: 30 }),
];

describe(PopularSwapsWidget, () => {
  it('starts with the largest', async () => {
    mountPopularSwaps();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toContain('Runner in 42');
  });

  it('disappears when there is nothing to show', async () => {
    mountPopularSwaps({ seed: { items: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Nothing was swapped');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountPopularSwaps({ seed: { items: [] } });

    const words = await screen.findByText('Nothing was swapped');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountPopularSwaps({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountPopularSwaps({
    seed = { items: itemsInTest },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ExchangesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideExchangesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ItemRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(PopularSwapsWidget);
    return repository;
  }
});
