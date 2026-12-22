import { Component, computed, inject } from '@angular/core';
import { ListingType, MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  injectSearch,
  provideSharedSearch,
} from '@marketplace/core/search/data-access';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingComparisonCard } from '@marketplace/entities/listing/ui';
import {
  ResultComparisonOptions,
  readResultComparisonOptions,
} from '../result-comparison-options';
import { ResultComparisonSkeleton } from '../result-comparison-skeleton/result-comparison-skeleton';

/** The best few of what a search found, next to each other. */
@Component({
  selector: 'search-result-comparison-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    ListingComparisonCard,
    ResultComparisonSkeleton,
    TextPipe,
  ],
  providers: [provideSharedSearch()],
  templateUrl: './result-comparison-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
    }
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    ul {
      display: flex;
      gap: calc(var(--space) * 4);
      overflow-x: auto;
    }
    li {
      flex: 1 0 min(70%, 15rem);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((!search.error() && search.result() && !search.result()?.items?.length))`,
  },
})
export class ResultComparisonWidget {
  private readonly widget = injectWidget<ResultComparisonOptions>();
  private readonly market = inject(MarketStore);
  protected readonly options = readResultComparisonOptions(this.widget.options);
  protected readonly search = injectSearch<Listing>();
  /** Only what is of the same type has the same things to compare. */
  protected readonly best = computed(() => {
    const items = this.search.result()?.items ?? [];
    return items
      .filter(({ type }) => type === items[0].type)
      .slice(0, this.options.count);
  });
  protected readonly type = computed((): ListingType => {
    const { catalog } = this.market.configuration();
    return catalog[this.best()[0]?.type] ?? { label: '', attributes: [] };
  });
}
