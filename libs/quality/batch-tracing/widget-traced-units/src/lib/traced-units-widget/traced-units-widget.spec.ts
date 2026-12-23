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
import { TracedUnitsWidget } from '../traced-units-widget/traced-units-widget';

describe(TracedUnitsWidget, () => {
  it('names the groups and what they come to', async () => {
    mountTracedUnits();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountTracedUnits({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountTracedUnits({
      seed: { stockMovements: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing was traced');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountTracedUnits({ seed: { stockMovements: [] } });

    const words = await screen.findByText('Nothing was traced');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountTracedUnits({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountTracedUnits({
    seed = { stockMovements: stockMovementMother.list(4) },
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
    TestBed.createComponent(TracedUnitsWidget);
    return repository;
  }
});
