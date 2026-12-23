import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { planTitle } from '@marketplace/entities/plan/model';
import {
  planMother,
  providePlanRepositoryFake,
  PlanRepositoryFake,
} from '@marketplace/entities/plan/testing';
import { PlansPage } from './plans-page';

describe(PlansPage, () => {
  it('shows what there is', async () => {
    const one = planMother.build();
    TestBed.configureTestingModule({
      providers: [
        providePlanRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(PlanRepositoryFake).setPlans([one]);
    TestBed.createComponent(PlansPage);

    expect((await screen.findAllByText(planTitle(one))).length).toBeGreaterThan(
      0,
    );
  });
});
