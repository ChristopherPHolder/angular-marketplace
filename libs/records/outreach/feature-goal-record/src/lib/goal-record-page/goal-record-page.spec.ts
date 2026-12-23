import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { of } from 'rxjs';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { goalTitle } from '@marketplace/entities/goal/model';
import {
  goalMother,
  provideGoalRepositoryFake,
  GoalRepositoryFake,
} from '@marketplace/entities/goal/testing';
import { GoalRecordPage } from './goal-record-page';

describe(GoalRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = goalMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideGoalRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(GoalRepositoryFake).setGoals([one]);
    TestBed.createComponent(GoalRecordPage);

    expect((await screen.findAllByText(goalTitle(one))).length).toBeGreaterThan(
      0,
    );
  });
});
