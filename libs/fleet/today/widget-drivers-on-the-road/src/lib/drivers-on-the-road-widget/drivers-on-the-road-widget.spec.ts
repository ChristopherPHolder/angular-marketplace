import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  RouteRepositoryFake,
  routeMother,
} from '@marketplace/entities/route/testing';
import { TodaySeed, provideTodayFakes } from '@marketplace/fleet/today/testing';
import { DriversOnTheRoadWidget } from '../drivers-on-the-road-widget/drivers-on-the-road-widget';

describe(DriversOnTheRoadWidget, () => {
  it('shows no more than the market wants', async () => {
    mountDriversOnTheRoad({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(routeMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountDriversOnTheRoad({ label: 'In a tab' });

    await screen.findAllByText(routeMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Drivers on the road' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountDriversOnTheRoad({
      seed: { routes: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nobody is on the road');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountDriversOnTheRoad({ seed: { routes: [] } });

    const words = await screen.findByText('Nobody is on the road');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountDriversOnTheRoad({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountDriversOnTheRoad();

    expect(
      (await screen.findAllByText(routeMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountDriversOnTheRoad({
    seed = { routes: routeMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: TodaySeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideTodayFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(RouteRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(DriversOnTheRoadWidget);
    return repository;
  }
});
