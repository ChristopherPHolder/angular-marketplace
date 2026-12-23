import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PurchaseOrderRepositoryFake,
  purchaseOrderMother,
} from '@marketplace/entities/purchase-order/testing';
import {
  BackordersSeed,
  provideBackordersFakes,
} from '@marketplace/fulfilment/backorders/testing';
import { IncomingStockWidget } from '../incoming-stock-widget/incoming-stock-widget';

describe(IncomingStockWidget, () => {
  it('shows no more than the market wants', async () => {
    mountIncomingStock({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [
      ...new Set(purchaseOrderMother.list(4).map((one) => one.number)),
    ];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountIncomingStock({ label: 'In a tab' });

    await screen.findAllByText(purchaseOrderMother.list(1)[0].number);
    expect(
      screen.queryByRole('heading', { name: 'Incoming stock' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountIncomingStock({
      seed: { purchaseOrders: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing is on the way');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountIncomingStock({ seed: { purchaseOrders: [] } });

    const words = await screen.findByText('Nothing is on the way');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountIncomingStock({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountIncomingStock();

    expect(
      (await screen.findAllByText(purchaseOrderMother.list(1)[0].number))
        .length,
    ).toBeGreaterThan(0);
  });

  function mountIncomingStock({
    seed = {
      purchaseOrders: purchaseOrderMother.list(4, {
        status: 'ordered',
        expectedAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: BackordersSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideBackordersFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PurchaseOrderRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(IncomingStockWidget);
    return repository;
  }
});
