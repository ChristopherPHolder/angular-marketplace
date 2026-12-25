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
import { SourcesStore } from '@marketplace/studio/sources/data-access';

/** Bringing things over. */
@Service()
export class ImportsStore extends KindStore<
  SourceConnection,
  SourceConnectionDraft
> {
  protected readonly domain = 'studio/imports';
  protected readonly loader = inject(SourceConnectionLoader);
  protected readonly repository = inject(SourceConnectionRepository);
  protected override readonly leavesTracesIn = [inject(SourcesStore)];
  protected override readonly tells = [
    {
      on: 'check',
      topic: 'import.finished',
      text: 'The import from {what} is done',
      value: 'name',
      tone: 'success',
    },
  ] as const;

  /** Asks again how it is doing. */
  async check(connection: SourceConnection): Promise<SourceConnection> {
    const checked = await this.repository.get(connection.id);
    if (checked.status === 'connected') {
      this.tell('check', checked);
    }
    this.refresh();
    return checked;
  }
}
