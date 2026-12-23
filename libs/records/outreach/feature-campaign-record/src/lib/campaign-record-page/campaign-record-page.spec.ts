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
import { campaignTitle } from '@marketplace/entities/campaign/model';
import {
  campaignMother,
  provideCampaignRepositoryFake,
  CampaignRepositoryFake,
} from '@marketplace/entities/campaign/testing';
import { CampaignRecordPage } from './campaign-record-page';

describe(CampaignRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = campaignMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideCampaignRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(CampaignRepositoryFake).setCampaigns([one]);
    TestBed.createComponent(CampaignRecordPage);

    expect(
      (await screen.findAllByText(campaignTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
