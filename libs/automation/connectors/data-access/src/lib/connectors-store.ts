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

/** Other systems that workflows can use. */
@Service()
export class ConnectorsStore extends KindStore<
  SourceConnection,
  SourceConnectionDraft
> {
  protected readonly domain = 'automation/connectors';
  protected readonly loader = inject(SourceConnectionLoader);
  protected readonly repository = inject(SourceConnectionRepository);
  protected override readonly moves = ['connected', 'off'] as const;
}
