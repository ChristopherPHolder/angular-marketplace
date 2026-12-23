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
import { supplierTitle } from '@marketplace/entities/supplier/model';
import {
  supplierMother,
  provideSupplierRepositoryFake,
  SupplierRepositoryFake,
} from '@marketplace/entities/supplier/testing';
import { SupplierRecordPage } from './supplier-record-page';

describe(SupplierRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = supplierMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideSupplierRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(SupplierRepositoryFake).setSuppliers([one]);
    TestBed.createComponent(SupplierRecordPage);

    expect(
      (await screen.findAllByText(supplierTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
