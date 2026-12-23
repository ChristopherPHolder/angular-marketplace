import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { vehicleTitle } from '@marketplace/entities/vehicle/model';
import {
  VehicleRepositoryFake,
  vehicleMother,
} from '@marketplace/entities/vehicle/testing';
import {
  VehiclesSeed,
  provideVehiclesFakes,
} from '@marketplace/fleet/vehicles/testing';
import { VehiclesPage } from '../vehicles-page/vehicles-page';

describe(VehiclesPage, () => {
  it('shows what there is', async () => {
    const vehicles = vehicleMother.list(3, {});
    await openPage({ vehicles });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Vehicles' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(vehicleTitle(vehicles[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      vehicles: [
        vehicleMother.build({ id: 'demo:1', name: 'Lantern' }),
        vehicleMother.build({ id: 'demo:2', name: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ vehicles: vehicleMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const vehicles = vehicleMother.list(1, {});
    await openPage({ vehicles }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(VehicleRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(vehicleTitle(vehicles[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ vehicles: vehicleMother.list(2, { status: 'ready' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send to the workshop (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(VehicleRepositoryFake)
          .getVehicles()
          .map(({ status }) => status),
      )
      .toEqual(['workshop', 'workshop']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = vehicleMother.list(2);
    await openPage(
      {
        vehicles: [
          { ...first, status: 'ready' },
          { ...second, status: 'on-the-road' },
        ],
      },
      '?status=on-the-road',
    );

    expect(
      (await screen.findAllByText(vehicleTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(vehicleTitle(first))).toEqual([]);
  });

  async function openPage(seed: VehiclesSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideVehiclesFakes(seed),
        provideRouter(
          [{ path: 'page', component: VehiclesPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(VehicleRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
