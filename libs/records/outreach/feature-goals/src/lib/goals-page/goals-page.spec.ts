import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { goalTitle } from '@marketplace/entities/goal/model';
import {
  goalMother,
  provideGoalRepositoryFake,
  GoalRepositoryFake,
} from '@marketplace/entities/goal/testing';
import { GoalsPage } from './goals-page';

describe(GoalsPage, () => {
  it('shows what there is', async () => {
    const one = goalMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideGoalRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(GoalRepositoryFake).setGoals([one]);
    TestBed.createComponent(GoalsPage);

    expect((await screen.findAllByText(goalTitle(one))).length).toBeGreaterThan(
      0,
    );
  });
});
