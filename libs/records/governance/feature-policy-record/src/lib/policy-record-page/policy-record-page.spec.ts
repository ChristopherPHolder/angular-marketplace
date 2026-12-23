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
import { policyTitle } from '@marketplace/entities/policy/model';
import {
  policyMother,
  providePolicyRepositoryFake,
  PolicyRepositoryFake,
} from '@marketplace/entities/policy/testing';
import { PolicyRecordPage } from './policy-record-page';

describe(PolicyRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = policyMother.build();
    TestBed.configureTestingModule({
      providers: [
        providePolicyRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(PolicyRepositoryFake).setPolicies([one]);
    TestBed.createComponent(PolicyRecordPage);

    expect(
      (await screen.findAllByText(policyTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
