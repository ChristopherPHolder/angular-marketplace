import { Service, inject } from '@angular/core';
import { ApiClient } from '@marketplace/core/api/util';

/** What the start page tells about a market. */
export interface MarketSummary {
  readonly market: string;
  readonly name: string;
  readonly description: string;
  /** What it feels like, such as `Clean shop`. */
  readonly preset: string;
  readonly language: string;
  readonly theme: Readonly<Record<string, string>>;
}

/** Somebody to try the demo as. */
export interface DemoPerson {
  readonly name: string;
  readonly email: string;
  readonly password: string;
  readonly role: string;
}

@Service()
export class Markets {
  private readonly api = inject(ApiClient);

  list(): Promise<readonly MarketSummary[]> {
    return this.api.get('markets');
  }

  demoPeople(): Promise<readonly DemoPerson[]> {
    return this.api.get('demo-people');
  }
}
