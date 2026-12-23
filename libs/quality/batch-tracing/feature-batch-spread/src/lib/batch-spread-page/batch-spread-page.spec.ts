import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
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
import { BatchSpreadPage } from '../batch-spread-page/batch-spread-page';

describe(BatchSpreadPage, () => {
  it('shows the newest', async () => {
    openPage({ stockMovements: [stockMovementMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          stockMovementTitle(stockMovementMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({
      stockMovements: stockMovementMother.list(3, { status: 'planned' }),
    });

    await expect
      .poll(() =>
        screen
          .getAllByText('Planned')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ stockMovements: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (
        await screen.findAllByText(
          stockMovementTitle(stockMovementMother.list(5)[0]),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (await screen.findByRole('link', { name: /Batches/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/quality/batch-tracing');
  });

  function openPage(seed: BatchTracingSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideBatchTracingFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(StockMovementRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(BatchSpreadPage);
    return fake;
  }
});
