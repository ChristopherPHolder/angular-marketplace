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
import { Order } from '@marketplace/entities/order/model';
import {
  OrderRepositoryFake,
  orderMother,
  provideOrderRepositoryFake,
} from '@marketplace/entities/order/testing';
import { Quote } from '@marketplace/entities/quote/model';
import {
  QuoteRepositoryFake,
  provideQuoteRepositoryFake,
  quoteMother,
} from '@marketplace/entities/quote/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface OrderConversionSeed {
  readonly quotes?: readonly Quote[];
  readonly orders?: readonly Order[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideOrderConversionFakes({ quotes: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(QuoteRepositoryFake).refuse(500)`.
 */
export function provideOrderConversionFakes(
  seed: OrderConversionSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'quoting.order-conversion.view',
        'quoting.order-conversion.manage',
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
    provideQuoteRepositoryFake(),
    provideOrderRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(QuoteRepositoryFake).setQuotes(seed.quotes ?? quoteMother.list(5));
      inject(OrderRepositoryFake).setOrders(seed.orders ?? orderMother.list(5));
    }),
  ]);
}
