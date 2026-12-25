import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { SourceConnectionRepository } from '@marketplace/entities/source-connection/data-access';
import {
  SourceConnection,
  SourceConnectionDraft,
  SOURCE_CONNECTION_KIND,
} from '@marketplace/entities/source-connection/model';
import { sourceConnectionMother } from './source-connection.mother';

/** Keeps connected sources in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class SourceConnectionRepositoryFake extends KindRepositoryFake<
  SourceConnection,
  SourceConnectionDraft
> {
  readonly kind = SOURCE_CONNECTION_KIND;
  protected readonly mother = sourceConnectionMother;
}

export function provideSourceConnectionRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    SourceConnectionRepositoryFake,
    {
      provide: SourceConnectionRepository,
      useExisting: SourceConnectionRepositoryFake,
    },
  ]);
}
