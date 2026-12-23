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
import { Certificate } from '@marketplace/entities/certificate/model';
import {
  CertificateRepositoryFake,
  certificateMother,
  provideCertificateRepositoryFake,
} from '@marketplace/entities/certificate/testing';
import { Item } from '@marketplace/entities/item/model';
import {
  ItemRepositoryFake,
  itemMother,
  provideItemRepositoryFake,
} from '@marketplace/entities/item/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface LabTestsSeed {
  readonly certificates?: readonly Certificate[];
  readonly items?: readonly Item[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideLabTestsFakes({ certificates: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(CertificateRepositoryFake).refuse(500)`.
 */
export function provideLabTestsFakes(
  seed: LabTestsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['quality.lab-tests.view', 'quality.lab-tests.manage'],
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
    provideCertificateRepositoryFake(),
    provideItemRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(CertificateRepositoryFake).setCertificates(
        seed.certificates ?? certificateMother.list(5),
      );
      inject(ItemRepositoryFake).setItems(seed.items ?? itemMother.list(5));
    }),
  ]);
}
