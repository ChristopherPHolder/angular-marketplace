import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  GoalRepositoryFake,
  goalMother,
} from '@marketplace/entities/goal/testing';
import {
  CategoryPlansSeed,
  provideCategoryPlansFakes,
} from '@marketplace/sourcing/category-plans/testing';
import { PlansDueWidget } from '../plans-due-widget/plans-due-widget';

describe(PlansDueWidget, () => {
  it('counts down to the next one', async () => {
    mountPlansDue();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountPlansDue({ seed: { goals: [] }, options: { whenEmpty: 'say' } });

    expect(await screen.findByText('No plan is due')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountPlansDue({ seed: { goals: [] }, options: { whenEmpty: 'hide' } });

    const words = await screen.findByText('No plan is due');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountPlansDue({ seed: { goals: [] } });

    const words = await screen.findByText('No plan is due');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountPlansDue({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountPlansDue({
    seed = {
      goals: [
        goalMother.build({ id: 'demo:1', dueAt: '2030-05-04T10:00:00Z' }),
      ],
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: CategoryPlansSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCategoryPlansFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(GoalRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(PlansDueWidget);
    return repository;
  }
});
