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
import { partnerTitle } from '@marketplace/entities/partner/model';
import {
  partnerMother,
  providePartnerRepositoryFake,
  PartnerRepositoryFake,
} from '@marketplace/entities/partner/testing';
import { PartnerRecordPage } from './partner-record-page';

describe(PartnerRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = partnerMother.build();
    TestBed.configureTestingModule({
      providers: [
        providePartnerRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(PartnerRepositoryFake).setPartners([one]);
    TestBed.createComponent(PartnerRecordPage);

    expect(
      (await screen.findAllByText(partnerTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
