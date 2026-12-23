import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { vehicleTitle } from '@marketplace/entities/vehicle/model';
import {
  vehicleMother,
  provideVehicleRepositoryFake,
  VehicleRepositoryFake,
} from '@marketplace/entities/vehicle/testing';
import { VehiclesPage } from './vehicles-page';

describe(VehiclesPage, () => {
  it('shows what there is', async () => {
    const one = vehicleMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideVehicleRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(VehicleRepositoryFake).setVehicles([one]);
    TestBed.createComponent(VehiclesPage);

    expect(
      (await screen.findAllByText(vehicleTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
