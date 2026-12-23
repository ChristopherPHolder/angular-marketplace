import { Service, afterNextRender, inject, signal } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { BrowserStorage } from '@marketplace/core/storage/util';

/** As many as fit below a search field. */
const MOST = 8;

/** What somebody looked for lately. It stays in this browser, nobody else learns about it. */
@Service()
export class RecentSearches {
  private readonly storage = inject(BrowserStorage);
  private readonly key = `searches:${inject(MarketStore).configuration().market}`;
  private readonly kept = signal<readonly string[]>([]);

  /** The last one first. */
  readonly texts = this.kept.asReadonly();

  constructor() {
    // The server can't know this. Both start empty, so nothing jumps while hydrating.
    afterNextRender(() => {
      const kept = this.storage.get<readonly string[]>(this.key);
      if (kept) this.kept.set(kept);
    });
  }

  /** The same words again only move to the front. */
  remember(text: string): void {
    const words = text.trim();
    if (!words) return;
    const before =
      this.storage.get<readonly string[]>(this.key) ?? this.texts();
    const others = before.filter(
      (one) => one.toLowerCase() !== words.toLowerCase(),
    );
    this.keep([words, ...others].slice(0, MOST));
  }

  forget(text: string): void {
    this.keep(this.texts().filter((one) => one !== text));
  }

  clear(): void {
    this.keep([]);
  }

  private keep(texts: readonly string[]): void {
    this.kept.set(texts);
    this.storage.set(this.key, texts);
  }
}
