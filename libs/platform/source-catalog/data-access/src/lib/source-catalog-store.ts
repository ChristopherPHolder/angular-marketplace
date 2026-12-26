import { Service, inject } from '@angular/core';
import { KindStore } from '@marketplace/core/kinds/data-access';
import {
  SourceConnection,
  SourceConnectionDraft,
} from '@marketplace/entities/source-connection/model';
import {
  SourceConnectionLoader,
  SourceConnectionRepository,
} from '@marketplace/entities/source-connection/data-access';

/** Systems a market can connect. */
@Service()
export class SourceCatalogStore extends KindStore<
  SourceConnection,
  SourceConnectionDraft
> {
  protected readonly domain = 'platform/source-catalog';
  protected readonly loader = inject(SourceConnectionLoader);
  protected readonly repository = inject(SourceConnectionRepository);
}
