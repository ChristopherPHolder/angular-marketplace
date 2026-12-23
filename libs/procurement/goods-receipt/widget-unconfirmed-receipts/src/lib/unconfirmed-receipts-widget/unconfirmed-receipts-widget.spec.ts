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
  GoodsReceiptSeed,
  provideGoodsReceiptFakes,
} from '@marketplace/procurement/goods-receipt/testing';
import { UnconfirmedReceiptsWidget } from '../unconfirmed-receipts-widget/unconfirmed-receipts-widget';

describe(UnconfirmedReceiptsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountUnconfirmedReceipts({ options: { count: 2 } });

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
    mountUnconfirmedReceipts({ label: 'In a tab' });

    await screen.findAllByText(purchaseOrderMother.list(1)[0].number);
    expect(
      screen.queryByRole('heading', { name: 'Receipts to confirm' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountUnconfirmedReceipts({
      seed: { purchaseOrders: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Every receipt is confirmed');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountUnconfirmedReceipts({ seed: { purchaseOrders: [] } });

    const words = await screen.findByText('Every receipt is confirmed');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountUnconfirmedReceipts({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountUnconfirmedReceipts();

    expect(
      (await screen.findAllByText(purchaseOrderMother.list(1)[0].number))
        .length,
    ).toBeGreaterThan(0);
  });

  function mountUnconfirmedReceipts({
    seed = {
      purchaseOrders: purchaseOrderMother.list(4, {
        status: 'partly-received',
        expectedAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: GoodsReceiptSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideGoodsReceiptFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PurchaseOrderRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(UnconfirmedReceiptsWidget);
    return repository;
  }
});
