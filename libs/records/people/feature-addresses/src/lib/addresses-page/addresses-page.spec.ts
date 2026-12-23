import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { addressTitle } from '@marketplace/entities/address/model';
import {
  addressMother,
  provideAddressRepositoryFake,
  AddressRepositoryFake,
} from '@marketplace/entities/address/testing';
import { AddressesPage } from './addresses-page';

describe(AddressesPage, () => {
  it('shows what there is', async () => {
    const one = addressMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideAddressRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(AddressRepositoryFake).setAddresses([one]);
    TestBed.createComponent(AddressesPage);

    expect(
      (await screen.findAllByText(addressTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
