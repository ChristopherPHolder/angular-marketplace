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
import { marketingCampaignTitle } from '@marketplace/entities/marketing-campaign/model';
import {
  marketingCampaignMother,
  provideMarketingCampaignRepositoryFake,
  MarketingCampaignRepositoryFake,
} from '@marketplace/entities/marketing-campaign/testing';
import { MarketingCampaignRecordPage } from './marketing-campaign-record-page';

describe(MarketingCampaignRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = marketingCampaignMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideMarketingCampaignRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(MarketingCampaignRepositoryFake).setMarketingCampaigns([
      one,
    ]);
    TestBed.createComponent(MarketingCampaignRecordPage);

    expect(
      (await screen.findAllByText(marketingCampaignTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
