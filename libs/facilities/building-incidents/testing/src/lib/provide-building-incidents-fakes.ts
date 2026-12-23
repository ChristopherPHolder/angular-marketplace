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
import { Incident } from '@marketplace/entities/incident/model';
import {
  IncidentRepositoryFake,
  incidentMother,
  provideIncidentRepositoryFake,
} from '@marketplace/entities/incident/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface BuildingIncidentsSeed {
  readonly incidents?: readonly Incident[];
  readonly documents?: readonly Document[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideBuildingIncidentsFakes({ incidents: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(IncidentRepositoryFake).refuse(500)`.
 */
export function provideBuildingIncidentsFakes(
  seed: BuildingIncidentsSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: [
        'facilities.building-incidents.view',
        'facilities.building-incidents.manage',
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
    provideIncidentRepositoryFake(),
    provideDocumentRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(IncidentRepositoryFake).setIncidents(
        seed.incidents ?? incidentMother.list(5),
      );
      inject(DocumentRepositoryFake).setDocuments(
        seed.documents ?? documentMother.list(5),
      );
    }),
  ]);
}
