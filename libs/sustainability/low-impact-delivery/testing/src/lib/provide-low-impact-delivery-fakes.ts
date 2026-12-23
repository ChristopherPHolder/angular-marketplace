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
import { BusinessRule } from '@marketplace/entities/business-rule/model';
import {
  BusinessRuleRepositoryFake,
  businessRuleMother,
  provideBusinessRuleRepositoryFake,
} from '@marketplace/entities/business-rule/testing';
import { Carrier } from '@marketplace/entities/carrier/model';
import {
  CarrierRepositoryFake,
  carrierMother,
  provideCarrierRepositoryFake,
} from '@marketplace/entities/carrier/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface LowImpactDeliverySeed {
  readonly carriers?: readonly Carrier[];
  readonly businessRules?: readonly BusinessRule[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideLowImpactDeliveryFakes({ businessRules: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(CarrierRepositoryFake).refuse(500)`.
 */
export function provideLowImpactDeliveryFakes(
  seed: LowImpactDeliverySeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'sustainability.low-impact-delivery.view',
        'sustainability.low-impact-delivery.manage',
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
    provideCarrierRepositoryFake(),
    provideBusinessRuleRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(CarrierRepositoryFake).setCarriers(
        seed.carriers ?? carrierMother.list(5),
      );
      inject(BusinessRuleRepositoryFake).setBusinessRules(
        seed.businessRules ?? businessRuleMother.list(5),
      );
    }),
  ]);
}
