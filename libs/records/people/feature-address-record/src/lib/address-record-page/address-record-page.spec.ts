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
import { addressTitle } from '@marketplace/entities/address/model';
import {
  addressMother,
  provideAddressRepositoryFake,
  AddressRepositoryFake,
} from '@marketplace/entities/address/testing';
import { AddressRecordPage } from './address-record-page';

describe(AddressRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = addressMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideAddressRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(AddressRepositoryFake).setAddresses([one]);
    TestBed.createComponent(AddressRecordPage);

    expect(
      (await screen.findAllByText(addressTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
