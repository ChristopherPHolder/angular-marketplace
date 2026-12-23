import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { LayoutRegistry } from '@marketplace/core/layout/util';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { Article } from '@marketplace/entities/article/model';
import {
  ArticleRepositoryFake,
  articleMother,
  provideArticleRepositoryFake,
} from '@marketplace/entities/article/testing';
import { MarketingCampaign } from '@marketplace/entities/marketing-campaign/model';
import {
  MarketingCampaignRepositoryFake,
  marketingCampaignMother,
  provideMarketingCampaignRepositoryFake,
} from '@marketplace/entities/marketing-campaign/testing';
import { provideSegmentRepositoryFake } from '@marketplace/entities/segment/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface LandingPagesSeed {
  readonly marketingCampaigns?: readonly MarketingCampaign[];
  readonly articles?: readonly Article[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideLandingPagesFakes({ marketingCampaigns: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(MarketingCampaignRepositoryFake).refuse(500)`.
 */
export function provideLandingPagesFakes(
  seed: LandingPagesSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'marketing.landing-pages.view',
        'marketing.landing-pages.manage',
      ],
    }),
    provideTrackerFake(),
    provideWidgetRegistryFake(),
    {
      // Nobody arranged these pages, so they show only their own content.
      provide: LayoutRegistry,
      useValue: {
        find: () => undefined,
        load: () => Promise.reject(new Error('No layouts here')),
      } satisfies LayoutRegistry,
    },
    provideMarketingCampaignRepositoryFake(),
    provideArticleRepositoryFake(),
    provideSegmentRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(MarketingCampaignRepositoryFake).setMarketingCampaigns(
        seed.marketingCampaigns ?? marketingCampaignMother.list(5),
      );
      inject(ArticleRepositoryFake).setArticles(
        seed.articles ?? articleMother.list(5),
      );
    }),
  ]);
}
