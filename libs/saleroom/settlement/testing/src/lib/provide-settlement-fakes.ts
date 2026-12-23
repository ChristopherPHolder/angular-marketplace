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
import { provideAuctionSaleRepositoryFake } from '@marketplace/entities/auction-sale/testing';
import { provideConsignmentRepositoryFake } from '@marketplace/entities/consignment/testing';
import { Invoice } from '@marketplace/entities/invoice/model';
import {
  InvoiceRepositoryFake,
  invoiceMother,
  provideInvoiceRepositoryFake,
} from '@marketplace/entities/invoice/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import { Lot } from '@marketplace/entities/lot/model';
import {
  LotRepositoryFake,
  lotMother,
  provideLotRepositoryFake,
} from '@marketplace/entities/lot/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface SettlementSeed {
  readonly lots?: readonly Lot[];
  readonly invoices?: readonly Invoice[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideSettlementFakes({ lots: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(LotRepositoryFake).refuse(500)`.
 */
export function provideSettlementFakes(
  seed: SettlementSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['saleroom.settlement.view', 'saleroom.settlement.manage'],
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
    provideLotRepositoryFake(),
    provideInvoiceRepositoryFake(),
    provideListingRepositoryFake(),
    provideAuctionSaleRepositoryFake(),
    provideConsignmentRepositoryFake(),
    provideUserRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(LotRepositoryFake).setLots(seed.lots ?? lotMother.list(5));
      inject(InvoiceRepositoryFake).setInvoices(
        seed.invoices ?? invoiceMother.list(5),
      );
    }),
  ]);
}
