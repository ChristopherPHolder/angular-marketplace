import { Service, inject } from '@angular/core';
import { KindStore, moreOf, oneOf } from '@marketplace/core/kinds/data-access';
import { App, AppDraft } from '@marketplace/entities/app/model';
import {
  AppLoader,
  AppRepository,
} from '@marketplace/entities/app/data-access';
import { SourceConnectionLoader } from '@marketplace/entities/source-connection/data-access';

/** Ready-made connectors to install. */
@Service()
export class ConnectorCatalogStore extends KindStore<App, AppDraft> {
  protected readonly domain = 'integrations/connector-catalog';
  protected readonly loader = inject(AppLoader);
  protected readonly repository = inject(AppRepository);
  protected override readonly moves = ['live', 'paused', 'rejected'] as const;
  readonly sourceConnections = moreOf(SourceConnectionLoader);
  readonly sourceConnection = oneOf(SourceConnectionLoader);
}
