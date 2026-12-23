import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  VehicleRepositoryFake,
  vehicleMother,
} from '@marketplace/entities/vehicle/testing';
import {
  VehiclesSeed,
  provideVehiclesFakes,
} from '@marketplace/fleet/vehicles/testing';
import { VehiclesOffTheRoadWidget } from '../vehicles-off-the-road-widget/vehicles-off-the-road-widget';

describe(VehiclesOffTheRoadWidget, () => {
  it('shows no more than the market wants', async () => {
    mountVehiclesOffTheRoad({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(vehicleMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountVehiclesOffTheRoad({ label: 'In a tab' });

    await screen.findAllByText(vehicleMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Vehicles to look after' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountVehiclesOffTheRoad({
      seed: { vehicles: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('There are no vehicles');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountVehiclesOffTheRoad({ seed: { vehicles: [] } });

    const words = await screen.findByText('There are no vehicles');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountVehiclesOffTheRoad({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['cards', 'rows'])('says what matters as “%s”', async (design) => {
    mountVehiclesOffTheRoad({ design });

    expect(
      (await screen.findAllByText(vehicleMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountVehiclesOffTheRoad({
    seed = { vehicles: vehicleMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: VehiclesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideVehiclesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(VehicleRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(VehiclesOffTheRoadWidget);
    return repository;
  }
});
