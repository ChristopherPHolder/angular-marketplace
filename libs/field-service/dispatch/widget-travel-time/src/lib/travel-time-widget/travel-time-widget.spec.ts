import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  RouteRepositoryFake,
  routeMother,
} from '@marketplace/entities/route/testing';
import {
  DispatchSeed,
  provideDispatchFakes,
} from '@marketplace/field-service/dispatch/testing';
import { TravelTimeWidget } from '../travel-time-widget/travel-time-widget';

describe(TravelTimeWidget, () => {
  it('names the groups and what they come to', async () => {
    mountTravelTime();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountTravelTime({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountTravelTime({ seed: { routes: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Nobody has driven');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountTravelTime({ seed: { routes: [] } });

    const words = await screen.findByText('Nobody has driven');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountTravelTime({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountTravelTime({
    seed = { routes: routeMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: DispatchSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideDispatchFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(RouteRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(TravelTimeWidget);
    return repository;
  }
});
