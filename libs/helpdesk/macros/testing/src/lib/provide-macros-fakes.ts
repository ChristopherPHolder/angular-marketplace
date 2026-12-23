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
import { Case } from '@marketplace/entities/case/model';
import {
  CaseRepositoryFake,
  caseMother,
  provideCaseRepositoryFake,
} from '@marketplace/entities/case/testing';
import { MessageTemplate } from '@marketplace/entities/message-template/model';
import {
  MessageTemplateRepositoryFake,
  messageTemplateMother,
  provideMessageTemplateRepositoryFake,
} from '@marketplace/entities/message-template/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface MacrosSeed {
  readonly messageTemplates?: readonly MessageTemplate[];
  readonly cases?: readonly Case[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideMacrosFakes({ messageTemplates: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(MessageTemplateRepositoryFake).refuse(500)`.
 */
export function provideMacrosFakes(
  seed: MacrosSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['helpdesk.macros.view', 'helpdesk.macros.manage'],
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
    provideCaseRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(MessageTemplateRepositoryFake).setMessageTemplates(
        seed.messageTemplates ?? messageTemplateMother.list(5),
      );
      inject(CaseRepositoryFake).setCases(seed.cases ?? caseMother.list(5));
    }),
  ]);
}
