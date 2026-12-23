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
  ApprovalsSeed,
  provideApprovalsFakes,
} from '@marketplace/purchasing/approvals/testing';
import { PurchasesToApproveWidget } from '../purchases-to-approve-widget/purchases-to-approve-widget';

describe(PurchasesToApproveWidget, () => {
  it('shows no more than the market wants', async () => {
    mountPurchasesToApprove({ options: { count: 2 } });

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
    mountPurchasesToApprove({ label: 'In a tab' });

    await screen.findAllByText(purchaseOrderMother.list(1)[0].number);
    expect(
      screen.queryByRole('heading', { name: 'Purchases to approve' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountPurchasesToApprove({
      seed: { purchaseOrders: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing waits for you');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountPurchasesToApprove({ seed: { purchaseOrders: [] } });

    const words = await screen.findByText('Nothing waits for you');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountPurchasesToApprove({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountPurchasesToApprove();

    expect(
      (await screen.findAllByText(purchaseOrderMother.list(1)[0].number))
        .length,
    ).toBeGreaterThan(0);
  });

  function mountPurchasesToApprove({
    seed = {
      purchaseOrders: purchaseOrderMother.list(4, {
        status: 'waiting',
        createdAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ApprovalsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideApprovalsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PurchaseOrderRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(PurchasesToApproveWidget);
    return repository;
  }
});
