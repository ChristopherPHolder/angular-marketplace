import { Component, computed, inject } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  injectSearch,
  provideSharedSearch,
} from '@marketplace/core/search/data-access';
import { ListPages } from '@marketplace/core/tables/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Listing } from '@marketplace/entities/listing/model';
import { groupBy } from '@marketplace/toolkit/collections';
import { Day } from '@marketplace/toolkit/dates';
import { ResultCalendarAgenda } from '../result-calendar-agenda/result-calendar-agenda';
import { ResultCalendarMonth } from '../result-calendar-month/result-calendar-month';
import {
  ResultCalendarOptions,
  readResultCalendarOptions,
} from '../result-calendar-options';
import { ResultCalendarSkeleton } from '../result-calendar-skeleton/result-calendar-skeleton';

/** A day with something on it. */
export interface ResultDay {
  readonly day: Day;
  readonly listings: readonly Listing[];
}

/**
 * What a search found by its day: when it takes place or ends, or when it came
 * in.
 */
@Component({
  selector: 'search-result-calendar-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    ListPages,
    ResultCalendarAgenda,
    ResultCalendarMonth,
    ResultCalendarSkeleton,
    TextPipe,
  ],
  providers: [provideSharedSearch()],
  templateUrl: './result-calendar-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    .found {
      margin: 0 0 calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((!search.error() && search.result() && !search.result()?.items?.length))`,
  },
})
export class ResultCalendarWidget {
  private readonly widget = injectWidget<ResultCalendarOptions>();
  private readonly market = inject(MarketStore);
  protected readonly design = this.widget.design ?? 'month';
  protected readonly options = readResultCalendarOptions(this.widget.options);
  protected readonly search = injectSearch<Listing>();
  protected readonly language = computed(
    () => this.market.configuration().language,
  );
  protected readonly days = computed((): readonly ResultDay[] =>
    [
      ...groupBy(this.search.result()?.items ?? [], (listing) =>
        this.dayOf(listing),
      ),
    ]
      .map(([day, listings]) => ({ day, listings }))
      .sort((one, other) => one.day.localeCompare(other.day)),
  );

  /** The first date the catalog asks for, such as when a concert is. */
  private dayOf({ type, attributes, endsAt, publishedAt }: Listing): Day {
    const dates = (
      this.market.configuration().catalog[type]?.attributes ?? []
    ).filter(({ type }) => type === 'date');
    const said = dates
      .map(({ name }) => attributes[name])
      .find((value) => typeof value === 'string');
    return String(said ?? endsAt ?? publishedAt).slice(0, 10);
  }
}
