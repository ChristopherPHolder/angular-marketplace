import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { rentalTitle } from '@marketplace/entities/rental/model';
import {
  rentalMother,
  provideRentalRepositoryFake,
  RentalRepositoryFake,
} from '@marketplace/entities/rental/testing';
import { RentalsPage } from './rentals-page';

describe(RentalsPage, () => {
  it('shows what there is', async () => {
    const one = rentalMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideRentalRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(RentalRepositoryFake).setRentals([one]);
    TestBed.createComponent(RentalsPage);

    expect(
      (await screen.findAllByText(rentalTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
