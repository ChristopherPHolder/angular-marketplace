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
import { supplierPriceTitle } from '@marketplace/entities/supplier-price/model';
import {
  supplierPriceMother,
  provideSupplierPriceRepositoryFake,
  SupplierPriceRepositoryFake,
} from '@marketplace/entities/supplier-price/testing';
import { SupplierPriceRecordPage } from './supplier-price-record-page';

describe(SupplierPriceRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = supplierPriceMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideSupplierPriceRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(SupplierPriceRepositoryFake).setSupplierPrices([one]);
    TestBed.createComponent(SupplierPriceRecordPage);

    expect(
      (await screen.findAllByText(supplierPriceTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
