import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import {
  VehicleStatus,
  vehicleTitle,
} from '@marketplace/entities/vehicle/model';
import {
  VehicleRepositoryFake,
  vehicleMother,
} from '@marketplace/entities/vehicle/testing';
import { provideVehiclesFakes } from '@marketplace/fleet/vehicles/testing';
import { VehiclePage } from '../vehicle-page/vehicle-page';

describe(VehiclePage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect(
      (await screen.findAllByText(vehicleTitle(ONE))).length,
    ).toBeGreaterThan(0);
    await expect.poll(() => document.title).toContain(vehicleTitle(ONE));
  });

  it('says so when it is gone', async () => {
    openPage({ id: 'demo:404' });

    expect(await screen.findByText('This isn’t here any more')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(vehicleTitle(ONE))).length,
    ).toBeGreaterThan(0);
  });

  it('takes the next step', async () => {
    const fake = openPage({ status: 'ready' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Send to the workshop' }),
    );

    await expect
      .poll(() => fake.getVehicles())
      .toMatchObject([{ status: 'workshop' }]);
  });

  const ONE = vehicleMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
    status = ONE.status,
  }: {
    readonly id?: string;
    readonly refusal?: number;
    readonly status?: VehicleStatus;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideVehiclesFakes({ vehicles: [{ ...ONE, status }] }),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    const fake = TestBed.inject(VehicleRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(VehiclePage);
    return fake;
  }
});
