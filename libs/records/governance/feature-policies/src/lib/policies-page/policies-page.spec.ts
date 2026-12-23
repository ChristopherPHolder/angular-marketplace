import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { policyTitle } from '@marketplace/entities/policy/model';
import {
  policyMother,
  providePolicyRepositoryFake,
  PolicyRepositoryFake,
} from '@marketplace/entities/policy/testing';
import { PoliciesPage } from './policies-page';

describe(PoliciesPage, () => {
  it('shows what there is', async () => {
    const one = policyMother.build();
    TestBed.configureTestingModule({
      providers: [
        providePolicyRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(PolicyRepositoryFake).setPolicies([one]);
    TestBed.createComponent(PoliciesPage);

    expect(
      (await screen.findAllByText(policyTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
