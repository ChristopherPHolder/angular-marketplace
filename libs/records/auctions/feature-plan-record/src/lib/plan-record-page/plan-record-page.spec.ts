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
import { planTitle } from '@marketplace/entities/plan/model';
import {
  planMother,
  providePlanRepositoryFake,
  PlanRepositoryFake,
} from '@marketplace/entities/plan/testing';
import { PlanRecordPage } from './plan-record-page';

describe(PlanRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = planMother.build();
    TestBed.configureTestingModule({
      providers: [
        providePlanRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(PlanRepositoryFake).setPlans([one]);
    TestBed.createComponent(PlanRecordPage);

    expect((await screen.findAllByText(planTitle(one))).length).toBeGreaterThan(
      0,
    );
  });
});
