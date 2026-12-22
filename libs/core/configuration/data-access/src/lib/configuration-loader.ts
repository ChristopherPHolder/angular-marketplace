import { isPlatformServer } from '@angular/common';
import {
  PLATFORM_ID,
  Service,
  TransferState,
  inject,
  makeStateKey,
} from '@angular/core';
import { ApiClient } from '@marketplace/core/api/util';
import {
  ConfigurationLayer,
  MarketConfiguration,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import { readLayer } from './read-layer';

/** Fetches markets, each one once. Doesn't change which market is shown. */
@Service({ autoProvided: false })
export class ConfigurationLoader {
  private readonly api = inject(ApiClient);
  private readonly transferState = inject(TransferState);
  private readonly isServer = isPlatformServer(inject(PLATFORM_ID));
  private readonly loaded = new Map<string, Promise<MarketConfiguration>>();

  /** Rejects with an `ApiError`, which `isMissing` when there is no such market. */
  load(market: string): Promise<MarketConfiguration> {
    const known = this.loaded.get(market);
    if (known) return known;
    const loading = this.fetch(market).catch((error: unknown) => {
      this.loaded.delete(market);
      throw error;
    });
    this.loaded.set(market, loading);
    return loading;
  }

  /** Loads it again next time, because somebody published something new. */
  forget(market: string): void {
    this.loaded.delete(market);
    this.transferState.remove(stateOf(market));
  }

  private async fetch(market: string): Promise<MarketConfiguration> {
    const sentByServer = stateOf(market);
    let layer = this.transferState.get(sentByServer, undefined);
    if (!layer) {
      const path = `markets/${encodeURIComponent(market)}/configuration`;
      layer = readLayer(await this.api.get<unknown>(path));
      if (this.isServer) this.transferState.set(sentByServer, layer);
    }
    // Links are built from the name in the address, whatever the answer says.
    return mergeConfiguration(layer, { market });
  }
}

const stateOf = (market: string) =>
  makeStateKey<ConfigurationLayer>(`market:${market}`);
