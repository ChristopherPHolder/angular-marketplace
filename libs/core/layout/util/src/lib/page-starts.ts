import { Service, inject, signal } from '@angular/core';
import {
  MarketStore,
  PageConfiguration,
} from '@marketplace/core/configuration/util';

/**
 * How a page is arranged until a market arranges it. How things respond stays up
 * to the market.
 */
export type PageStart = Omit<PageConfiguration, 'interactions'>;

/**
 * How each page is arranged. A market's own arrangement replaces what the page
 * starts with completely, so nothing turns up that the market took away.
 */
@Service()
export class PageStarts {
  private readonly market = inject(MarketStore);
  private readonly starts = signal<Readonly<Record<string, PageStart>>>({});

  /** For the route of a page, before the page opens. */
  add(page: string, start: PageStart): void {
    this.starts.update((starts) => ({ ...starts, [page]: start }));
  }

  /** Missing when neither the market nor the page itself says anything. */
  arrangementOf(page: string): PageConfiguration | undefined {
    return this.market.configuration().pages[page] ?? this.starts()[page];
  }
}
