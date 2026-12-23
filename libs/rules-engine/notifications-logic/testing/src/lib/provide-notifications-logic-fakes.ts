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
import { Notification } from '@marketplace/entities/notification/model';
import {
  NotificationRepositoryFake,
  notificationMother,
  provideNotificationRepositoryFake,
} from '@marketplace/entities/notification/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface NotificationsLogicSeed {
  readonly businessRules?: readonly BusinessRule[];
  readonly notifications?: readonly Notification[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideNotificationsLogicFakes({ businessRules: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(BusinessRuleRepositoryFake).refuse(500)`.
 */
export function provideNotificationsLogicFakes(
  seed: NotificationsLogicSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'rules-engine.notifications-logic.view',
        'rules-engine.notifications-logic.manage',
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
    provideBusinessRuleRepositoryFake(),
    provideNotificationRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(BusinessRuleRepositoryFake).setBusinessRules(
        seed.businessRules ?? businessRuleMother.list(5),
      );
      inject(NotificationRepositoryFake).setNotifications(
        seed.notifications ?? notificationMother.list(5),
      );
    }),
  ]);
}
