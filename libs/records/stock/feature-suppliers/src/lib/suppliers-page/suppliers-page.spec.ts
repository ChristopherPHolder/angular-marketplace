import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { supplierTitle } from '@marketplace/entities/supplier/model';
import {
  supplierMother,
  provideSupplierRepositoryFake,
  SupplierRepositoryFake,
} from '@marketplace/entities/supplier/testing';
import { SuppliersPage } from './suppliers-page';

describe(SuppliersPage, () => {
  it('shows what there is', async () => {
    const one = supplierMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideSupplierRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(SupplierRepositoryFake).setSuppliers([one]);
    TestBed.createComponent(SuppliersPage);

    expect(
      (await screen.findAllByText(supplierTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
