import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { supplierPriceTitle } from '@marketplace/entities/supplier-price/model';
import {
  supplierPriceMother,
  provideSupplierPriceRepositoryFake,
  SupplierPriceRepositoryFake,
} from '@marketplace/entities/supplier-price/testing';
import { SupplierPricesPage } from './supplier-prices-page';

describe(SupplierPricesPage, () => {
  it('shows what there is', async () => {
    const one = supplierPriceMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideSupplierPriceRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(SupplierPriceRepositoryFake).setSupplierPrices([one]);
    TestBed.createComponent(SupplierPricesPage);

    expect(
      (await screen.findAllByText(supplierPriceTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
