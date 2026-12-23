import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  PlanRepositoryFake,
  planMother,
} from '@marketplace/entities/plan/testing';
import {
  NewProductsSeed,
  provideNewProductsFakes,
} from '@marketplace/planning/new-products/testing';
import { ForecastGapWidget } from '../forecast-gap-widget/forecast-gap-widget';

describe(ForecastGapWidget, () => {
  it('shows no more than the market wants', async () => {
    mountForecastGap({ options: { count: 2 } });

    await screen.findAllByText(planMother.list(1)[0].name);
    expect(screen.queryByText(planMother.list(3)[2].name)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountForecastGap({ label: 'In a tab' });

    await screen.findAllByText(planMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Forecasts to set' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountForecastGap({ seed: { plans: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('Every launch has a plan');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountForecastGap({ seed: { plans: [] } });

    const words = await screen.findByText('Every launch has a plan');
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
      (await screen.findAllByText(planMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountForecastGap({
    seed = { plans: planMother.list(4, { status: 'offered' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: NewProductsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideNewProductsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PlanRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(ForecastGapWidget);
    return repository;
  }
});
