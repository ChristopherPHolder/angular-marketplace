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
import { Partner } from '@marketplace/entities/partner/model';
import {
  PartnerRepositoryFake,
  partnerMother,
  providePartnerRepositoryFake,
} from '@marketplace/entities/partner/testing';
import { Quote } from '@marketplace/entities/quote/model';
import {
  QuoteRepositoryFake,
  provideQuoteRepositoryFake,
  quoteMother,
} from '@marketplace/entities/quote/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface ManagedServicesSeed {
  readonly partners?: readonly Partner[];
  readonly quotes?: readonly Quote[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideManagedServicesFakes({ partners: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(PartnerRepositoryFake).refuse(500)`.
 */
export function provideManagedServicesFakes(
  seed: ManagedServicesSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'seller-relations.managed-services.view',
        'seller-relations.managed-services.manage',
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
    providePartnerRepositoryFake(),
    provideQuoteRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(PartnerRepositoryFake).setPartners(
        seed.partners ?? partnerMother.list(5),
      );
      inject(QuoteRepositoryFake).setQuotes(seed.quotes ?? quoteMother.list(5));
    }),
  ]);
}
