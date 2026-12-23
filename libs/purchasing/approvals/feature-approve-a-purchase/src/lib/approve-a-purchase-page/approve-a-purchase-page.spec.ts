import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import {
  PurchaseOrderStatus,
  purchaseOrderTitle,
} from '@marketplace/entities/purchase-order/model';
import {
  PurchaseOrderRepositoryFake,
  purchaseOrderMother,
} from '@marketplace/entities/purchase-order/testing';
import { provideApprovalsFakes } from '@marketplace/purchasing/approvals/testing';
import { ApproveAPurchasePage } from '../approve-a-purchase-page/approve-a-purchase-page';

describe(ApproveAPurchasePage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect(
      (await screen.findAllByText(purchaseOrderTitle(ONE))).length,
    ).toBeGreaterThan(0);
    await expect.poll(() => document.title).toContain(purchaseOrderTitle(ONE));
  });

  it('says so when it is gone', async () => {
    openPage({ id: 'demo:404' });

    expect(await screen.findByText('This isn’t here any more')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(purchaseOrderTitle(ONE))).length,
    ).toBeGreaterThan(0);
  });

  it('takes the next step', async () => {
    const fake = openPage({ status: 'draft' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Cancel' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Yes, go on' }),
    );

    await expect
      .poll(() => fake.getPurchaseOrders())
      .toMatchObject([{ status: 'cancelled' }]);
  });

  it('says what happened when', async () => {
    openPage();

    expect(
      await screen.findByRole('heading', { name: 'What happened when' }),
    ).toBeInstanceOf(HTMLElement);
    expect((await screen.findAllByText('Expected')).length).toBeGreaterThan(0);
  });

  const ONE = purchaseOrderMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
    status = ONE.status,
  }: {
    readonly id?: string;
    readonly refusal?: number;
    readonly status?: PurchaseOrderStatus;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideApprovalsFakes({ purchaseOrders: [{ ...ONE, status }] }),
        provideApiClientFake(),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    const fake = TestBed.inject(PurchaseOrderRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(ApproveAPurchasePage);
    return fake;
  }
});
