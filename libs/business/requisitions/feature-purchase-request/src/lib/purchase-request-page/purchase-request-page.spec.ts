import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { provideRequisitionsFakes } from '@marketplace/business/requisitions/testing';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import {
  RequisitionStatus,
  requisitionTitle,
} from '@marketplace/entities/requisition/model';
import {
  RequisitionRepositoryFake,
  requisitionMother,
} from '@marketplace/entities/requisition/testing';
import { PurchaseRequestPage } from '../purchase-request-page/purchase-request-page';

describe(PurchaseRequestPage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect(
      (await screen.findAllByText(requisitionTitle(ONE))).length,
    ).toBeGreaterThan(0);
    await expect.poll(() => document.title).toContain(requisitionTitle(ONE));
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
      (await screen.findAllByText(requisitionTitle(ONE))).length,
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
      .poll(() => fake.getRequisitions())
      .toMatchObject([{ status: 'cancelled' }]);
  });

  it('says what happened when', async () => {
    openPage();

    expect(
      await screen.findByRole('heading', { name: 'What happened when' }),
    ).toBeInstanceOf(HTMLElement);
    expect((await screen.findAllByText('Needed by')).length).toBeGreaterThan(0);
  });

  const ONE = requisitionMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
    status = ONE.status,
  }: {
    readonly id?: string;
    readonly refusal?: number;
    readonly status?: RequisitionStatus;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideRequisitionsFakes({ requisitions: [{ ...ONE, status }] }),
        provideApiClientFake(),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    const fake = TestBed.inject(RequisitionRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(PurchaseRequestPage);
    return fake;
  }
});
