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
  StockMovementStatus,
  stockMovementTitle,
} from '@marketplace/entities/stock-movement/model';
import {
  StockMovementRepositoryFake,
  stockMovementMother,
} from '@marketplace/entities/stock-movement/testing';
import { provideBatchTracingFakes } from '@marketplace/quality/batch-tracing/testing';
import { BatchRecordPage } from '../batch-record-page/batch-record-page';

describe(BatchRecordPage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect(
      (await screen.findAllByText(stockMovementTitle(ONE))).length,
    ).toBeGreaterThan(0);
    await expect.poll(() => document.title).toContain(stockMovementTitle(ONE));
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
      (await screen.findAllByText(stockMovementTitle(ONE))).length,
    ).toBeGreaterThan(0);
  });

  it('takes the next step', async () => {
    const fake = openPage({ status: 'planned' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Mark as done' }),
    );

    await expect
      .poll(() => fake.getStockMovements())
      .toMatchObject([{ status: 'done' }]);
  });

  const ONE = stockMovementMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
    status = ONE.status,
  }: {
    readonly id?: string;
    readonly refusal?: number;
    readonly status?: StockMovementStatus;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideBatchTracingFakes({ stockMovements: [{ ...ONE, status }] }),
        provideApiClientFake(),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    const fake = TestBed.inject(StockMovementRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(BatchRecordPage);
    return fake;
  }
});
