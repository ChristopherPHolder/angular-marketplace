import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { stockItemTitle } from '@marketplace/entities/stock-item/model';
import {
  stockItemMother,
  provideStockItemRepositoryFake,
  StockItemRepositoryFake,
} from '@marketplace/entities/stock-item/testing';
import { StockItemsPage } from './stock-items-page';

describe(StockItemsPage, () => {
  it('shows what there is', async () => {
    const one = stockItemMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideStockItemRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(StockItemRepositoryFake).setStockItems([one]);
    TestBed.createComponent(StockItemsPage);

    expect(
      (await screen.findAllByText(stockItemTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
