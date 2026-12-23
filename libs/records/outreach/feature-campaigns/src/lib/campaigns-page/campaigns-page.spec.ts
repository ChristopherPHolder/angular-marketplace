import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { campaignTitle } from '@marketplace/entities/campaign/model';
import {
  campaignMother,
  provideCampaignRepositoryFake,
  CampaignRepositoryFake,
} from '@marketplace/entities/campaign/testing';
import { CampaignsPage } from './campaigns-page';

describe(CampaignsPage, () => {
  it('shows what there is', async () => {
    const one = campaignMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideCampaignRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(CampaignRepositoryFake).setCampaigns([one]);
    TestBed.createComponent(CampaignsPage);

    expect(
      (await screen.findAllByText(campaignTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
