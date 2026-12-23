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
  ConsignmentStatus,
  consignmentTitle,
} from '@marketplace/entities/consignment/model';
import {
  ConsignmentRepositoryFake,
  consignmentMother,
} from '@marketplace/entities/consignment/testing';
import { provideConsignedStockFakes } from '@marketplace/wholesale/consigned-stock/testing';
import { DealerConsignmentPage } from '../dealer-consignment-page/dealer-consignment-page';

describe(DealerConsignmentPage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect(
      (await screen.findAllByText(consignmentTitle(ONE))).length,
    ).toBeGreaterThan(0);
    await expect.poll(() => document.title).toContain(consignmentTitle(ONE));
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
      (await screen.findAllByText(consignmentTitle(ONE))).length,
    ).toBeGreaterThan(0);
  });

  it('takes the next step', async () => {
    const fake = openPage({ status: 'offered' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Accept' }),
    );

    await expect
      .poll(() => fake.getConsignments())
      .toMatchObject([{ status: 'accepted' }]);
  });

  const ONE = consignmentMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
    status = ONE.status,
  }: {
    readonly id?: string;
    readonly refusal?: number;
    readonly status?: ConsignmentStatus;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideConsignedStockFakes({ consignments: [{ ...ONE, status }] }),
        provideApiClientFake(),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    const fake = TestBed.inject(ConsignmentRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(DealerConsignmentPage);
    return fake;
  }
});
