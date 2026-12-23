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
import { providePaymentRepositoryFake } from '@marketplace/entities/payment/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface StatementsSeed {
  readonly invoices?: readonly Invoice[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideStatementsFakes({ invoices: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(InvoiceRepositoryFake).refuse(500)`.
 */
export function provideStatementsFakes(
  seed: StatementsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['earnings.statements.view', 'earnings.statements.manage'],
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
    providePaymentRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(InvoiceRepositoryFake).setInvoices(
        seed.invoices ?? invoiceMother.list(5),
      );
    }),
  ]);
}
