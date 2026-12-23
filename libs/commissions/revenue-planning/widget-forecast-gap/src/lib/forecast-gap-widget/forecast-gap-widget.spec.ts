import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  RevenuePlanningSeed,
  provideRevenuePlanningFakes,
} from '@marketplace/commissions/revenue-planning/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  GoalRepositoryFake,
  goalMother,
} from '@marketplace/entities/goal/testing';
import { ForecastGapWidget } from '../forecast-gap-widget/forecast-gap-widget';

describe(ForecastGapWidget, () => {
  it('shows no more than the market wants', async () => {
    mountForecastGap({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(goalMother.list(4).map((one) => one.title))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountForecastGap({ label: 'In a tab' });

    await screen.findAllByText(goalMother.list(1)[0].title);
    expect(screen.queryByRole('heading', { name: 'Forecast gap' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountForecastGap({ seed: { goals: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('The plan holds');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountForecastGap({ seed: { goals: [] } });

    const words = await screen.findByText('The plan holds');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountForecastGap({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountForecastGap();

    expect(
      (await screen.findAllByText(goalMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountForecastGap({
    seed = {
      goals: goalMother.list(4, {
        status: 'at-risk',
        dueAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: RevenuePlanningSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideRevenuePlanningFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(GoalRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ForecastGapWidget);
    return repository;
  }
});
