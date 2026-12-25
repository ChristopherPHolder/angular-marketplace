import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import {
  SourceConnection,
  SourceConnectionDraft,
} from '@marketplace/entities/source-connection/model';
import {
  SourceConnectionLoader,
  SourceConnectionRepository,
} from '@marketplace/entities/source-connection/data-access';
import { SyncRunLoader } from '@marketplace/entities/sync-run/data-access';

/** Automatic product data from suppliers. */
@Service()
export class FeedsStore extends KindStore<
  SourceConnection,
  SourceConnectionDraft
> {
  protected readonly domain = 'catalog-ops/feeds';
  protected readonly loader = inject(SourceConnectionLoader);
  protected readonly repository = inject(SourceConnectionRepository);
  protected override readonly moves = ['connected', 'off'] as const;
  readonly syncRuns = moreOf(SyncRunLoader);
  readonly syncRun = oneOf(SyncRunLoader);
}
