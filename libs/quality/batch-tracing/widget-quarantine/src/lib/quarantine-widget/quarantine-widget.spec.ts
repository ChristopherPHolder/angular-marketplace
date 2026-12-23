import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  StockMovementRepositoryFake,
  stockMovementMother,
} from '@marketplace/entities/stock-movement/testing';
import {
  BatchTracingSeed,
  provideBatchTracingFakes,
} from '@marketplace/quality/batch-tracing/testing';
import { QuarantineWidget } from '../quarantine-widget/quarantine-widget';

describe(QuarantineWidget, () => {
  it('disappears when there is nothing to show', async () => {
    mountQuarantine({
      seed: { stockMovements: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing is in quarantine');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountQuarantine({ seed: { stockMovements: [] } });

    const words = await screen.findByText('Nothing is in quarantine');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountQuarantine({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountQuarantine();

    expect(
      (
        await screen.findAllByText(
          stockMovementMother.list(1)[0].stockItemName,
          { exact: false },
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  function mountQuarantine({
    seed = {
      stockMovements: stockMovementMother.list(4, {
        status: 'done',
        movedAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: BatchTracingSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideBatchTracingFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(StockMovementRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(QuarantineWidget);
    return repository;
  }
});
