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
import { provideMarketingCampaignRepositoryFake } from '@marketplace/entities/marketing-campaign/testing';
import { MessageTemplate } from '@marketplace/entities/message-template/model';
import {
  MessageTemplateRepositoryFake,
  messageTemplateMother,
  provideMessageTemplateRepositoryFake,
} from '@marketplace/entities/message-template/testing';
import { Segment } from '@marketplace/entities/segment/model';
import {
  SegmentRepositoryFake,
  provideSegmentRepositoryFake,
  segmentMother,
} from '@marketplace/entities/segment/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface NewslettersSeed {
  readonly messageTemplates?: readonly MessageTemplate[];
  readonly segments?: readonly Segment[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideNewslettersFakes({ messageTemplates: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(MessageTemplateRepositoryFake).refuse(500)`.
 */
export function provideNewslettersFakes(
  seed: NewslettersSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'marketing.newsletters.view',
        'marketing.newsletters.manage',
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
    provideMessageTemplateRepositoryFake(),
    provideSegmentRepositoryFake(),
    provideMarketingCampaignRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(MessageTemplateRepositoryFake).setMessageTemplates(
        seed.messageTemplates ?? messageTemplateMother.list(5),
      );
      inject(SegmentRepositoryFake).setSegments(
        seed.segments ?? segmentMother.list(5),
      );
    }),
  ]);
}
