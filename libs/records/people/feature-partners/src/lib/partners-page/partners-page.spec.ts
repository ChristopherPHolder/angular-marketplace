import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { partnerTitle } from '@marketplace/entities/partner/model';
import {
  partnerMother,
  providePartnerRepositoryFake,
  PartnerRepositoryFake,
} from '@marketplace/entities/partner/testing';
import { PartnersPage } from './partners-page';

describe(PartnersPage, () => {
  it('shows what there is', async () => {
    const one = partnerMother.build();
    TestBed.configureTestingModule({
      providers: [
        providePartnerRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(PartnerRepositoryFake).setPartners([one]);
    TestBed.createComponent(PartnersPage);

    expect(
      (await screen.findAllByText(partnerTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
