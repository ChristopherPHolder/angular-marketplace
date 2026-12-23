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
  CashForecastSeed,
  provideCashForecastFakes,
} from '@marketplace/treasury/cash-forecast/testing';
import { NextShortfallWidget } from '../next-shortfall-widget/next-shortfall-widget';

describe(NextShortfallWidget, () => {
  it('shows no more than the market wants', async () => {
    mountNextShortfall({ options: { count: 2 } });

    await screen.findAllByText(planMother.list(1)[0].name);
    expect(screen.queryByText(planMother.list(3)[2].name)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountNextShortfall({ label: 'In a tab' });

    await screen.findAllByText(planMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Next forecast step' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountNextShortfall({ seed: { plans: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No shortfall is in sight');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountNextShortfall({ seed: { plans: [] } });

    const words = await screen.findByText('No shortfall is in sight');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountNextShortfall({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountNextShortfall();

    expect(
      (await screen.findAllByText(planMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountNextShortfall({
    seed = { plans: planMother.list(4, { status: 'draft' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: CashForecastSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCashForecastFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PlanRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(NextShortfallWidget);
    return repository;
  }
});
