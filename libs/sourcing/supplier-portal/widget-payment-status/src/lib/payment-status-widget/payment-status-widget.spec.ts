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
  SupplierPortalSeed,
  provideSupplierPortalFakes,
} from '@marketplace/sourcing/supplier-portal/testing';
import { PaymentStatusWidget } from '../payment-status-widget/payment-status-widget';

describe(PaymentStatusWidget, () => {
  it('names the groups and what they come to', async () => {
    mountPaymentStatus();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountPaymentStatus({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountPaymentStatus({
      seed: { purchaseOrders: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('There are no orders');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountPaymentStatus({ seed: { purchaseOrders: [] } });

    const words = await screen.findByText('There are no orders');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountPaymentStatus({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountPaymentStatus({
    seed = { purchaseOrders: purchaseOrderMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: SupplierPortalSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSupplierPortalFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PurchaseOrderRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(PaymentStatusWidget);
    return repository;
  }
});
