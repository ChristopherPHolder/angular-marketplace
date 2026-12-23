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
  DispositionSeed,
  provideDispositionFakes,
} from '@marketplace/returns-center/disposition/testing';
import { LotsWaitingWidget } from '../lots-waiting-widget/lots-waiting-widget';

describe(LotsWaitingWidget, () => {
  it('shows no more than the market wants', async () => {
    mountLotsWaiting({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [
      ...new Set(stockItemMother.list(4).map((one) => one.itemName)),
    ];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountLotsWaiting({ label: 'In a tab' });

    await screen.findAllByText(stockItemMother.list(1)[0].itemName);
    expect(screen.queryByRole('heading', { name: 'Lots waiting' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountLotsWaiting({
      seed: { stockItems: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('No lot is waiting');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountLotsWaiting({ seed: { stockItems: [] } });

    const words = await screen.findByText('No lot is waiting');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountLotsWaiting({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountLotsWaiting();

    expect(
      (await screen.findAllByText(stockItemMother.list(1)[0].itemName)).length,
    ).toBeGreaterThan(0);
  });

  function mountLotsWaiting({
    seed = {
      stockItems: stockItemMother.list(4, {
        status: 'checking',
        updatedAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: DispositionSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideDispositionFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(StockItemRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(LotsWaitingWidget);
    return repository;
  }
});
