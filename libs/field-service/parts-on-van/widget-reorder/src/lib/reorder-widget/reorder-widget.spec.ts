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
  PartsOnVanSeed,
  providePartsOnVanFakes,
} from '@marketplace/field-service/parts-on-van/testing';
import { ReorderWidget } from '../reorder-widget/reorder-widget';

describe(ReorderWidget, () => {
  it('shows no more than the market wants', async () => {
    mountReorder({ options: { count: 2 } });

    await screen.findAllByText(stockItemMother.list(1)[0].itemName);
    expect(screen.queryByText(stockItemMother.list(3)[2].itemName)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountReorder({ label: 'In a tab' });

    await screen.findAllByText(stockItemMother.list(1)[0].itemName);
    expect(screen.queryByRole('heading', { name: 'To reorder' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountReorder({ seed: { stockItems: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Nothing to order');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountReorder({ seed: { stockItems: [] } });

    const words = await screen.findByText('Nothing to order');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountReorder({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountReorder();

    expect(
      (await screen.findAllByText(stockItemMother.list(1)[0].itemName)).length,
    ).toBeGreaterThan(0);
  });

  function mountReorder({
    seed = {
      stockItems: stockItemMother.list(4, { status: 'available', quantity: 7 }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: PartsOnVanSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        providePartsOnVanFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(StockItemRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ReorderWidget);
    return repository;
  }
});
