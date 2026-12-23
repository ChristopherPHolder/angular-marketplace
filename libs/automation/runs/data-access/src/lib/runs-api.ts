import { Service, inject } from '@angular/core';
import { ApiClient } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';

/** What only the server may do with a run: go on where it failed, or end it. */
@Service()
export class RunsApi {
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);

  async retry(id: string): Promise<void> {
    await this.api.post(this.path(id, 'retry'));
  }

  async stop(id: string): Promise<void> {
    await this.api.post(this.path(id, 'stop'));
  }

  private path(id: string, action: string): string {
    const { market } = this.market.configuration();
    return `markets/${market}/areas/automation/runs/${encodeURIComponent(id)}/${action}`;
  }
}
