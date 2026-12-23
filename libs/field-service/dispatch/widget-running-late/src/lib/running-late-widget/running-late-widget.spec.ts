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
import { RunningLateWidget } from '../running-late-widget/running-late-widget';

describe(RunningLateWidget, () => {
  it('shows no more than the market wants', async () => {
    mountRunningLate({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(routeMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountRunningLate({ label: 'In a tab' });

    await screen.findAllByText(routeMother.list(1)[0].name);
    expect(screen.queryByRole('heading', { name: 'On the road' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountRunningLate({ seed: { routes: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Nobody is late');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountRunningLate({ seed: { routes: [] } });

    const words = await screen.findByText('Nobody is late');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountRunningLate({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountRunningLate();

    expect(
      (await screen.findAllByText(routeMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountRunningLate({
    seed = {
      routes: routeMother.list(4, {
        status: 'driving',
        startsAt: '2026-03-02T10:00:00Z',
      }),
    },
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
    TestBed.createComponent(RunningLateWidget);
    return repository;
  }
});
