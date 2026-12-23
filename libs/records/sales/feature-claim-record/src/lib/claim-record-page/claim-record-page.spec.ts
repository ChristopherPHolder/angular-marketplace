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
import { claimTitle } from '@marketplace/entities/claim/model';
import {
  claimMother,
  provideClaimRepositoryFake,
  ClaimRepositoryFake,
} from '@marketplace/entities/claim/testing';
import { ClaimRecordPage } from './claim-record-page';

describe(ClaimRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = claimMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideClaimRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(ClaimRepositoryFake).setClaims([one]);
    TestBed.createComponent(ClaimRecordPage);

    expect(
      (await screen.findAllByText(claimTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
