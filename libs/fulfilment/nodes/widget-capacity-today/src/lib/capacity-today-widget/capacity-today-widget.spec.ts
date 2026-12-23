import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  StockItemRepositoryFake,
  stockItemMother,
} from '@marketplace/entities/stock-item/testing';
import {
  NodesSeed,
  provideNodesFakes,
} from '@marketplace/fulfilment/nodes/testing';
import { CapacityTodayWidget } from '../capacity-today-widget/capacity-today-widget';

const stockItemsInTest = [
  stockItemMother.build({ id: 'demo:1', itemName: 'Kettle', quantity: 340 }),
  stockItemMother.build({ id: 'demo:2', itemName: 'Blanket', quantity: 210 }),
  stockItemMother.build({ id: 'demo:3', itemName: 'Lamp', quantity: 90 }),
];

describe(CapacityTodayWidget, () => {
  it('starts with the largest', async () => {
    mountCapacityToday();

    const rows = await screen.findAllByRole('rowheader');
    expect(rows).toHaveLength(3);
    expect(rows[0].textContent).toContain('Kettle');
  });

  it('disappears when there is nothing to show', async () => {
    mountCapacityToday({
      seed: { stockItems: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing is stored');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountCapacityToday({ seed: { stockItems: [] } });

    const words = await screen.findByText('Nothing is stored');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountCapacityToday({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountCapacityToday({
    seed = { stockItems: stockItemsInTest },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: NodesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideNodesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(StockItemRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(CapacityTodayWidget);
    return repository;
  }
});
