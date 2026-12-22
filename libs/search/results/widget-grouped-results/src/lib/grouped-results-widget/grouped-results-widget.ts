import { Component } from '@angular/core';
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
import {
  GroupedResultsOptions,
  readGroupedResultsOptions,
} from '../grouped-results-options';
import { GroupedResultsSkeleton } from '../grouped-results-skeleton/grouped-results-skeleton';
import { GroupedResultsView } from '../grouped-results-view/grouped-results-view';

/**
 * What a search found, sorted into a few heaps, for people who only half know
 * what they want.
 */
@Component({
  selector: 'search-grouped-results-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    GroupedResultsSkeleton,
    GroupedResultsView,
    ListPages,
    TextPipe,
  ],
  providers: [provideSharedSearch()],
  template: `@if (!search.error() && search.result()) {
      @if (!search.result()?.items?.length) {
        <ds-empty-state
          [heading]="'Nothing fits what you are looking for' | text"
          [level]="3"
        />
      } @else {
        <p class="found" role="status">
          {{ '{count} found' | text: { count: search.result()?.total ?? 0 } }}
        </p>
        <search-grouped-results-view
          [listings]="search.result()?.items ?? []"
        />
        <core-list-pages
          [count]="search.pages()"
          [page]="search.query().page"
          (pageChange)="search.goToPage($event)"
        />
      }
    } @else if (search.error()) {
      <core-error-message
        message="We couldn’t search just now"
        (retry)="search.reload()"
      />
    } @else {
      <search-grouped-results-skeleton />
    }`,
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
export class GroupedResultsWidget {
  private readonly widget = injectWidget<GroupedResultsOptions>();
  protected readonly options = readGroupedResultsOptions(this.widget.options);
  protected readonly search = injectSearch<Listing>();
}
