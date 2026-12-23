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
import { rentalTitle } from '@marketplace/entities/rental/model';
import {
  rentalMother,
  provideRentalRepositoryFake,
  RentalRepositoryFake,
} from '@marketplace/entities/rental/testing';
import { RentalRecordPage } from './rental-record-page';

describe(RentalRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = rentalMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideRentalRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(RentalRepositoryFake).setRentals([one]);
    TestBed.createComponent(RentalRecordPage);

    expect(
      (await screen.findAllByText(rentalTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
