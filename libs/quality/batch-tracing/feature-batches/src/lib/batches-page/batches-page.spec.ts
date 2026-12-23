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
import { stockMovementTitle } from '@marketplace/entities/stock-movement/model';
import {
  StockMovementRepositoryFake,
  stockMovementMother,
} from '@marketplace/entities/stock-movement/testing';
import {
  BatchTracingSeed,
  provideBatchTracingFakes,
} from '@marketplace/quality/batch-tracing/testing';
import { BatchesPage } from '../batches-page/batches-page';

describe(BatchesPage, () => {
  it('shows what there is', async () => {
    const stockMovements = stockMovementMother.list(3, {});
    await openPage({ stockMovements });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Batches' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(stockMovementTitle(stockMovements[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage(
      { stockMovements: stockMovementMother.list(2, {}) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const stockMovements = stockMovementMother.list(1, {});
    await openPage({ stockMovements }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(StockMovementRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(stockMovementTitle(stockMovements[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({
      stockMovements: stockMovementMother.list(2, { status: 'planned' }),
    });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Mark as done (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(StockMovementRepositoryFake)
          .getStockMovements()
          .map(({ status }) => status),
      )
      .toEqual(['done', 'done']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = stockMovementMother.list(2);
    await openPage(
      {
        stockMovements: [
          { ...first, status: 'planned' },
          { ...second, status: 'done' },
        ],
      },
      '?status=done',
    );

    expect(
      (await screen.findAllByText(stockMovementTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(stockMovementTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: BatchTracingSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideBatchTracingFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: BatchesPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(StockMovementRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
