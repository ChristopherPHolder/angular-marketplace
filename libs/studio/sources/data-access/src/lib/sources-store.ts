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

/** Where a market gets its things from. */
@Service()
export class SourcesStore extends KindStore<
  SourceConnection,
  SourceConnectionDraft
> {
  protected readonly domain = 'studio/sources';
  protected readonly loader = inject(SourceConnectionLoader);
  protected readonly repository = inject(SourceConnectionRepository);
  protected override readonly moves = ['connected', 'off'] as const;
  protected override readonly tells = [
    {
      on: 'check',
      topic: 'source.failed',
      text: '{what} stopped answering',
      value: 'name',
      tone: 'danger',
    },
  ] as const;

  /** Asks again how it is doing. */
  async check(connection: SourceConnection): Promise<SourceConnection> {
    const checked = await this.repository.get(connection.id);
    if (checked.status === 'failing') {
      this.tell('check', checked);
    }
    this.refresh();
    return checked;
  }
}
