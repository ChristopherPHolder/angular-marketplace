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
import { Document } from '@marketplace/entities/document/model';
import {
  DocumentRepositoryFake,
  documentMother,
  provideDocumentRepositoryFake,
} from '@marketplace/entities/document/testing';
import { Supplier } from '@marketplace/entities/supplier/model';
import {
  SupplierRepositoryFake,
  provideSupplierRepositoryFake,
  supplierMother,
} from '@marketplace/entities/supplier/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface TradeAgreementsSeed {
  readonly documents?: readonly Document[];
  readonly suppliers?: readonly Supplier[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideTradeAgreementsFakes({ documents: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(DocumentRepositoryFake).refuse(500)`.
 */
export function provideTradeAgreementsFakes(
  seed: TradeAgreementsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'cross-border.trade-agreements.view',
        'cross-border.trade-agreements.manage',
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
    provideDocumentRepositoryFake(),
    provideSupplierRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(DocumentRepositoryFake).setDocuments(
        seed.documents ?? documentMother.list(5),
      );
      inject(SupplierRepositoryFake).setSuppliers(
        seed.suppliers ?? supplierMother.list(5),
      );
    }),
  ]);
}
