import { ResourceRef, Service, inject, resource, signal } from '@angular/core';
import { ApiClient } from '@marketplace/core/api/util';

/** What a list of markets shows. */
export interface MarketSummary {
  /** Also its address. */
  readonly market: string;
  readonly name: string;
  readonly description: string;
  readonly preset: string;
  readonly language: string;
  readonly theme: Readonly<Record<string, string>>;
}

/** Whole looks to start from. */
export interface PresetSummary {
  readonly name: string;
  readonly label: string;
  readonly frame: string;
  readonly pages: readonly string[];
  readonly interactions: Readonly<Record<string, string>>;
}

export interface NewMarket {
  readonly market: string;
  readonly name: string;
  readonly description: string;
  readonly language: string;
  readonly currency: string;
  readonly preset: string;
  /** Its modules, what it sells and its colors are where the new one starts. */
  readonly like: string;
}

/** Every market this app runs. */
@Service()
export class MarketsStore {
  private readonly api = inject(ApiClient);
  private readonly read = signal(0);

  /** Call it where `inject()` works. */
  markets(): ResourceRef<readonly MarketSummary[] | undefined> {
    return resource({
      id: 'studio:markets',
      params: () => this.read(),
      loader: () => this.api.get<readonly MarketSummary[]>('markets'),
    });
  }

  presets(): ResourceRef<readonly PresetSummary[] | undefined> {
    return resource({
      id: 'studio:presets',
      loader: () => this.api.get<readonly PresetSummary[]>('presets'),
    });
  }

  /** Opens it. Rejects with a conflict when the address is taken. */
  async create(market: NewMarket): Promise<MarketSummary> {
    const created = await this.api.post<MarketSummary>('markets', market);
    this.refresh();
    return created;
  }

  /** Lists that are open load again. */
  refresh(): void {
    this.read.update((times) => times + 1);
  }
}
