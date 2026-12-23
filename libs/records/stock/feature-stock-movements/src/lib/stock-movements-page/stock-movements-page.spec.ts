import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { stockMovementTitle } from '@marketplace/entities/stock-movement/model';
import {
  stockMovementMother,
  provideStockMovementRepositoryFake,
  StockMovementRepositoryFake,
} from '@marketplace/entities/stock-movement/testing';
import { StockMovementsPage } from './stock-movements-page';

describe(StockMovementsPage, () => {
  it('shows what there is', async () => {
    const one = stockMovementMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideStockMovementRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(StockMovementRepositoryFake).setStockMovements([one]);
    TestBed.createComponent(StockMovementsPage);

    expect(
      (await screen.findAllByText(stockMovementTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
