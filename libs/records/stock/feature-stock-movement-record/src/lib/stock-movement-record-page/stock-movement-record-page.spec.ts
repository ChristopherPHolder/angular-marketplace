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
import { stockMovementTitle } from '@marketplace/entities/stock-movement/model';
import {
  stockMovementMother,
  provideStockMovementRepositoryFake,
  StockMovementRepositoryFake,
} from '@marketplace/entities/stock-movement/testing';
import { StockMovementRecordPage } from './stock-movement-record-page';

describe(StockMovementRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = stockMovementMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideStockMovementRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(StockMovementRepositoryFake).setStockMovements([one]);
    TestBed.createComponent(StockMovementRecordPage);

    expect(
      (await screen.findAllByText(stockMovementTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
