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
import { Invoice } from '@marketplace/entities/invoice/model';
import {
  InvoiceRepositoryFake,
  invoiceMother,
  provideInvoiceRepositoryFake,
} from '@marketplace/entities/invoice/testing';
import { Subscription } from '@marketplace/entities/subscription/model';
import {
  SubscriptionRepositoryFake,
  provideSubscriptionRepositoryFake,
  subscriptionMother,
} from '@marketplace/entities/subscription/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface BillingRunsSeed {
  readonly invoices?: readonly Invoice[];
  readonly subscriptions?: readonly Subscription[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideBillingRunsFakes({ invoices: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(InvoiceRepositoryFake).refuse(500)`.
 */
export function provideBillingRunsFakes(
  seed: BillingRunsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'recurring.billing-runs.view',
        'recurring.billing-runs.manage',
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
    provideInvoiceRepositoryFake(),
    provideSubscriptionRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(InvoiceRepositoryFake).setInvoices(
        seed.invoices ?? invoiceMother.list(5),
      );
      inject(SubscriptionRepositoryFake).setSubscriptions(
        seed.subscriptions ?? subscriptionMother.list(5),
      );
    }),
  ]);
}
