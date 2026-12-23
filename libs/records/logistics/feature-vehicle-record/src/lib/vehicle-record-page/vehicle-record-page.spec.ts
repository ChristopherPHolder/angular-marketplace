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
import { vehicleTitle } from '@marketplace/entities/vehicle/model';
import {
  vehicleMother,
  provideVehicleRepositoryFake,
  VehicleRepositoryFake,
} from '@marketplace/entities/vehicle/testing';
import { VehicleRecordPage } from './vehicle-record-page';

describe(VehicleRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = vehicleMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideVehicleRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(VehicleRepositoryFake).setVehicles([one]);
    TestBed.createComponent(VehicleRecordPage);

    expect(
      (await screen.findAllByText(vehicleTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
