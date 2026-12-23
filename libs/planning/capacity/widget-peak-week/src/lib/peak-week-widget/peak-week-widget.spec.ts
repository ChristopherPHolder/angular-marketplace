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
  CapacitySeed,
  provideCapacityFakes,
} from '@marketplace/planning/capacity/testing';
import { PeakWeekWidget } from '../peak-week-widget/peak-week-widget';

describe(PeakWeekWidget, () => {
  it('shows no more than the market wants', async () => {
    mountPeakWeek({ options: { count: 2 } });

    await screen.findAllByText(planMother.list(1)[0].name);
    expect(screen.queryByText(planMother.list(3)[2].name)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountPeakWeek({ label: 'In a tab' });

    await screen.findAllByText(planMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Peak weeks planned' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountPeakWeek({ seed: { plans: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No peak is planned');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountPeakWeek({ seed: { plans: [] } });

    const words = await screen.findByText('No peak is planned');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountPeakWeek({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountPeakWeek();

    expect(
      (await screen.findAllByText(planMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountPeakWeek({
    seed = { plans: planMother.list(4, { status: 'offered' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: CapacitySeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCapacityFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(PlanRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(PeakWeekWidget);
    return repository;
  }
});
