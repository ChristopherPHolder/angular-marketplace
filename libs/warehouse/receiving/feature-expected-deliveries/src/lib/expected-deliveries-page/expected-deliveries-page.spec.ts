import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { purchaseOrderTitle } from '@marketplace/entities/purchase-order/model';
import {
  PurchaseOrderRepositoryFake,
  purchaseOrderMother,
} from '@marketplace/entities/purchase-order/testing';
import {
  ReceivingSeed,
  provideReceivingFakes,
} from '@marketplace/warehouse/receiving/testing';
import { ExpectedDeliveriesPage } from '../expected-deliveries-page/expected-deliveries-page';

describe(ExpectedDeliveriesPage, () => {
  it('shows what there is', async () => {
    const purchaseOrders = purchaseOrderMother.list(3, { status: 'ordered' });
    await openPage({ purchaseOrders });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Expected deliveries',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(purchaseOrderTitle(purchaseOrders[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage(
      { purchaseOrders: purchaseOrderMother.list(2, { status: 'ordered' }) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const purchaseOrders = purchaseOrderMother.list(1, { status: 'ordered' });
    await openPage({ purchaseOrders }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(PurchaseOrderRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(purchaseOrderTitle(purchaseOrders[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({
      purchaseOrders: purchaseOrderMother.list(2, { status: 'ordered' }),
    });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Partly received (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(PurchaseOrderRepositoryFake)
          .getPurchaseOrders()
          .map(({ status }) => status),
      )
      .toEqual(['partly-received', 'partly-received']);
  });

  async function openPage(seed: ReceivingSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideReceivingFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: ExpectedDeliveriesPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(PurchaseOrderRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
