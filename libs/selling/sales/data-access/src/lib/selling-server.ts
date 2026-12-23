import { Service, inject } from '@angular/core';
import { ApiClient, QueryParams } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';

/** What our server only does for sellers. Paths are such as `returns/demo:5/decision`. */
@Service()
export class SellingServer {
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);

  get<Answer>(path: string, params?: QueryParams): Promise<Answer> {
    return this.api.get<Answer>(this.pathTo(path), params);
  }

  post<Answer>(path: string, body: unknown): Promise<Answer> {
    return this.api.post<Answer>(this.pathTo(path), body);
  }

  put<Answer>(path: string, body: unknown): Promise<Answer> {
    return this.api.put<Answer>(this.pathTo(path), body);
  }

  private pathTo(path: string): string {
    return `markets/${this.market.configuration().market}/areas/selling/${path}`;
  }
}
