import { Service, inject } from '@angular/core';
import { KindLoader } from '@marketplace/core/kinds/data-access';
import type { SourceConnection } from '@marketplace/entities/source-connection/model';
import { SourceConnectionRepository } from './source-connection-repository';

/** Loads connected sources for a page, and follows what is asked for. */
@Service()
export class SourceConnectionLoader extends KindLoader<SourceConnection> {
  protected readonly repository = inject(SourceConnectionRepository);
}
