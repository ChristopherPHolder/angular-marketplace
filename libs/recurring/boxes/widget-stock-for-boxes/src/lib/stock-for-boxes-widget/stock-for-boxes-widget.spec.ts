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
  BoxesSeed,
  provideBoxesFakes,
} from '@marketplace/recurring/boxes/testing';
import { StockForBoxesWidget } from '../stock-for-boxes-widget/stock-for-boxes-widget';

describe(StockForBoxesWidget, () => {
  it('adds up what counts', async () => {
    mountStockForBoxes();
    const bar = await screen.findByRole('progressbar');

    await expect.poll(() => bar.getAttribute('aria-valuenow')).toBe('4');
  });

  it('disappears when there is nothing to show', async () => {
    mountStockForBoxes({ seed: { items: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No item is listed');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountStockForBoxes({ seed: { items: [] } });

    const words = await screen.findByText('No item is listed');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountStockForBoxes({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountStockForBoxes({
    seed = { items: itemMother.list(4, { status: 'approved' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: BoxesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideBoxesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(ItemRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(StockForBoxesWidget);
    return repository;
  }
});
