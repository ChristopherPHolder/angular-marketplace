import { Service, inject } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { rememberedList } from '@marketplace/core/consent/util';

/** As many as fit below a search field. */
const MOST = 8;

/** What somebody looked for lately. Nobody else learns about it. */
@Service()
export class RecentSearches {
  private readonly kept = rememberedList(
    `searches:${inject(MarketStore).configuration().market}`,
  );

  /** The last one first. */
  readonly texts = this.kept.items;

  /** The same words again only move to the front. */
  remember(text: string): void {
    const words = text.trim();
    if (!words) return;
    const others = this.kept
      .latest()
      .filter((one) => one.toLowerCase() !== words.toLowerCase());
    this.kept.keep([words, ...others].slice(0, MOST));
  }

  forget(text: string): void {
    this.kept.keep(this.texts().filter((one) => one !== text));
  }

  clear(): void {
    this.kept.keep([]);
  }
}
