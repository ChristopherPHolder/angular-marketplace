import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { LayoutRegistry } from '@marketplace/core/layout/util';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { provideArticleRepositoryFake } from '@marketplace/entities/article/testing';
import { provideMediaAssetRepositoryFake } from '@marketplace/entities/media-asset/testing';
import { MessageTemplate } from '@marketplace/entities/message-template/model';
import {
  MessageTemplateRepositoryFake,
  messageTemplateMother,
  provideMessageTemplateRepositoryFake,
} from '@marketplace/entities/message-template/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface EmailsSeed {
  readonly messageTemplates?: readonly MessageTemplate[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideEmailsFakes({ messageTemplates: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(MessageTemplateRepositoryFake).refuse(500)`.
 */
export function provideEmailsFakes(
  seed: EmailsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['content.emails.view', 'content.emails.manage'],
    }),
    provideApiClientFake(),
    provideActionsFake(),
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
    provideMediaAssetRepositoryFake(),
    provideArticleRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(MessageTemplateRepositoryFake).setMessageTemplates(
        seed.messageTemplates ?? messageTemplateMother.list(5),
      );
    }),
  ]);
}
