import { isPlatformServer } from '@angular/common';
import {
  PLATFORM_ID,
  PendingTasks,
  Service,
  TransferState,
  afterNextRender,
  effect,
  inject,
  makeStateKey,
  untracked,
} from '@angular/core';
import { ApiClient } from '@marketplace/core/api/util';
import {
  MarketStore,
  NO_LAYERS,
  PersonalLayers,
  PersonalStore,
  SettingDocument,
  Subjects,
  isOwnSubject,
} from '@marketplace/core/configuration/util';
import { Session } from '@marketplace/core/session/util';
import { BrowserStorage } from '@marketplace/core/storage/util';

/**
 * Keeps `PersonalStore` in step with who is looking at which market. What a
 * visitor chooses stays in their browser. What a signed-in person chooses is
 * kept by the server, and follows them to other devices.
 */
@Service({ autoProvided: false })
export class PersonalLoader {
  private readonly api = inject(ApiClient);
  private readonly market = inject(MarketStore);
  private readonly session = inject(Session);
  private readonly store = inject(PersonalStore);
  private readonly storage = inject(BrowserStorage);
  private readonly transferState = inject(TransferState);
  private readonly pending = inject(PendingTasks);
  private readonly isServer = isPlatformServer(inject(PLATFORM_ID));
  private isHydrated = false;
  private version = 0;

  constructor() {
    this.store.keepWith((subject, values) => this.keep(subject, values));
    // A visitor's own choices only after the first paint, so hydrating fits.
    afterNextRender(() => {
      this.isHydrated = true;
      const { market } = this.market.configuration();
      if (market && !this.session.user()) this.addKept(market);
    });
    effect(() => {
      const { market } = this.market.configuration();
      const userId = this.session.user()?.id;
      untracked(() => void this.load(market, userId));
    });
  }

  private addKept(market: string): void {
    this.store.use({ ...this.store.layers(), person: this.kept(market) });
  }

  private async load(
    market: string,
    userId: string | undefined,
  ): Promise<void> {
    const version = ++this.version;
    // Whoever was here before must not see on what the next one gets.
    this.store.use(NO_LAYERS);
    if (!market) return;
    const done = this.pending.add();
    try {
      const key = makeStateKey<PersonalLayers>(
        `personal:${market}:${userId ?? ''}`,
      );
      let layers = this.transferState.get(key, undefined);
      if (!layers) {
        layers = await this.api.get<PersonalLayers>(
          `markets/${encodeURIComponent(market)}/personal`,
        );
        if (this.isServer) this.transferState.set(key, layers);
      } else if (!this.isServer) {
        // Only for the first look. After that the server is asked again.
        this.transferState.remove(key);
      }
      if (version !== this.version) return;
      this.store.use(layers);
      if (!userId && this.isHydrated) this.addKept(market);
    } catch {
      // Without an answer everything is as the code and the market have it.
    } finally {
      done();
    }
  }

  private keep(subject: string, values: SettingDocument | undefined): void {
    const { market } = this.market.configuration();
    if (!isOwnSubject(subject)) return;
    if (!this.session.user()) {
      const { [subject]: _, ...others } = this.kept(market);
      this.storage.set(
        storageKey(market),
        values ? { ...others, [subject]: values } : others,
      );
      return;
    }
    const path = `markets/${encodeURIComponent(market)}/personal/own/${encodeURIComponent(subject)}`;
    const sent = values ? this.api.put(path, values) : this.api.delete(path);
    // It stays on screen. Next time it is as the server has it.
    sent.catch(() => undefined);
  }

  private kept(market: string): Subjects {
    return this.storage.get<Subjects>(storageKey(market)) ?? {};
  }
}

const storageKey = (market: string) => `personal:${market}`;
