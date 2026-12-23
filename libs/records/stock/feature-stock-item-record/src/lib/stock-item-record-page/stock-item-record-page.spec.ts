import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { of } from 'rxjs';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { stockItemTitle } from '@marketplace/entities/stock-item/model';
import {
  stockItemMother,
  provideStockItemRepositoryFake,
  StockItemRepositoryFake,
} from '@marketplace/entities/stock-item/testing';
import { StockItemRecordPage } from './stock-item-record-page';

describe(StockItemRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = stockItemMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideStockItemRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(StockItemRepositoryFake).setStockItems([one]);
    TestBed.createComponent(StockItemRecordPage);

    expect(
      (await screen.findAllByText(stockItemTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
