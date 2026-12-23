import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { claimTitle } from '@marketplace/entities/claim/model';
import {
  claimMother,
  provideClaimRepositoryFake,
  ClaimRepositoryFake,
} from '@marketplace/entities/claim/testing';
import { ClaimsPage } from './claims-page';

describe(ClaimsPage, () => {
  it('shows what there is', async () => {
    const one = claimMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideClaimRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(ClaimRepositoryFake).setClaims([one]);
    TestBed.createComponent(ClaimsPage);

    expect(
      (await screen.findAllByText(claimTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
