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
  ApprovalsSeed,
  provideApprovalsFakes,
} from '@marketplace/purchasing/approvals/testing';
import { PurchasesToApprovePage } from '../purchases-to-approve-page/purchases-to-approve-page';

describe(PurchasesToApprovePage, () => {
  it('shows what there is', async () => {
    const purchaseOrders = purchaseOrderMother.list(3, { status: 'waiting' });
    await openPage({ purchaseOrders });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Purchases to approve',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(purchaseOrderTitle(purchaseOrders[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage(
      { purchaseOrders: purchaseOrderMother.list(2, { status: 'waiting' }) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const purchaseOrders = purchaseOrderMother.list(1, { status: 'waiting' });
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
      purchaseOrders: purchaseOrderMother.list(2, { status: 'waiting' }),
    });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Approve (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(PurchaseOrderRepositoryFake)
          .getPurchaseOrders()
          .map(({ status }) => status),
      )
      .toEqual(['approved', 'approved']);
  });

  async function openPage(seed: ApprovalsSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideApprovalsFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: PurchasesToApprovePage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(PurchaseOrderRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
