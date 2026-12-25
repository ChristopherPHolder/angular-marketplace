import { Service } from '@angular/core';
import { KindRepository } from '@marketplace/core/kinds/data-access';
import {
  SourceConnection,
  SourceConnectionDraft,
  SOURCE_CONNECTION_KIND,
} from '@marketplace/entities/source-connection/model';

/** The connected sources of the current market, from our own backend. */
@Service()
export class SourceConnectionRepository extends KindRepository<
  SourceConnection,
  SourceConnectionDraft
> {
  readonly kind = SOURCE_CONNECTION_KIND;
}
