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

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface RetentionSeed {
  readonly documents?: readonly Document[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideRetentionFakes({ documents: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(DocumentRepositoryFake).refuse(500)`.
 */
export function provideRetentionFakes(
  seed: RetentionSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['compliance.retention.view', 'compliance.retention.manage'],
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
    provideEnvironmentInitializer(() => {
      inject(DocumentRepositoryFake).setDocuments(
        seed.documents ?? documentMother.list(5),
      );
    }),
  ]);
}
