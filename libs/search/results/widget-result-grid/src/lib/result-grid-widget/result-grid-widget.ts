import { Component, computed, effect, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { ArrangementName } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readFromPage } from '@marketplace/core/page-state/util';
import {
  injectSearch,
  provideSharedSearch,
} from '@marketplace/core/search/data-access';
import { ListPages } from '@marketplace/core/tables/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Listing } from '@marketplace/entities/listing/model';
import {
  ListingCardName,
  ListingCollection,
} from '@marketplace/entities/listing/ui';
import { LoadingMore } from '@marketplace/interactions/loading-more';
import {
  RESULT_LOOK,
  ResultsStore,
} from '@marketplace/search/results/data-access';
import {
  ResultGridOptions,
  readResultGridOptions,
} from '../result-grid-options';

/** The arrangement of each design. */
const LIKE: Readonly<Record<string, ArrangementName>> = {
  'small-tiles': 'grid',
  'large-tiles': 'large-tiles',
  masonry: 'masonry',
};

/** The card of each choice. A small one is up to the arrangement. */
const CARDS: Readonly<
  Record<ResultGridOptions['card'], ListingCardName | undefined>
> = {
  small: undefined,
  'with-facts': 'card',
  'with-chips': 'chips',
};

/** What a search found, as pictures beside each other. */
@Component({
  selector: 'search-result-grid-widget',
  imports: [
    Button,
    EmptyState,
    ErrorMessage,
    ListPages,
    ListingCollection,
    LoadingMore,
    LoadingState,
    TextPipe,
  ],
  providers: [provideSharedSearch()],
  templateUrl: './result-grid-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    .found {
      margin: 0 0 calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
    .end {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 0 calc(var(--space) * 6);

      &:has(.range):has(core-list-pages) {
        justify-content: space-between;
      }
    }
    /* It measures itself to know how many numbers fit. */
    core-list-pages {
      flex: 0 1 28rem;
    }
    .range {
      margin: calc(var(--space) * 6) 0 0;
      color: var(--color-text-muted);
    }
    .more:not([hidden]) {
      display: flex;
      margin: calc(var(--space) * 6) auto 0;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((!search.error() && search.result() && !search.result()?.items?.length))`,
  },
})
export class ResultGridWidget {
  private readonly widget = injectWidget<ResultGridOptions>();
  protected readonly design = this.widget.design ?? 'small-tiles';
  protected readonly options = readResultGridOptions(this.widget.options);
  protected readonly card = CARDS[this.options.card];
  protected readonly search = injectSearch<Listing>();
  protected readonly like = LIKE[this.design];
  private readonly look = readFromPage(RESULT_LOOK);
  protected readonly isList = computed(() => this.look() === 'list');
  /** Which of all results are on the page: the ones before, while the next load. */
  protected readonly range = computed(() => {
    const { query, items } = this.search.shown();
    const { total = 0, pageSize = 0 } = this.search.result() ?? {};
    const to = Math.min(total, (query?.page ?? 1) * pageSize);
    return { from: to - items.length + 1, to, total };
  });

  constructor() {
    const results = inject(ResultsStore);
    effect(() => results.remember(this.search.shown().items));
  }
}
