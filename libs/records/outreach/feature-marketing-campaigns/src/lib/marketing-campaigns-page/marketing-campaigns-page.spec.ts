import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { marketingCampaignTitle } from '@marketplace/entities/marketing-campaign/model';
import {
  marketingCampaignMother,
  provideMarketingCampaignRepositoryFake,
  MarketingCampaignRepositoryFake,
} from '@marketplace/entities/marketing-campaign/testing';
import { MarketingCampaignsPage } from './marketing-campaigns-page';

describe(MarketingCampaignsPage, () => {
  it('shows what there is', async () => {
    const one = marketingCampaignMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideMarketingCampaignRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(MarketingCampaignRepositoryFake).setMarketingCampaigns([
      one,
    ]);
    TestBed.createComponent(MarketingCampaignsPage);

    expect(
      (await screen.findAllByText(marketingCampaignTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
