import { Component } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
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
import { ListingCollection } from '@marketplace/entities/listing/ui';
import { LoadingMore } from '@marketplace/interactions/loading-more';
import {
  ResultListOptions,
  readResultListOptions,
} from '../result-list-options';
import { ResultListTable } from '../result-list-table/result-list-table';

/** What a search found, line by line, to read and compare. */
@Component({
  selector: 'search-result-list-widget',
  imports: [
    Button,
    EmptyState,
    ErrorMessage,
    ListPages,
    ListingCollection,
    LoadingMore,
    LoadingState,
    ResultListTable,
    TextPipe,
  ],
  providers: [provideSharedSearch()],
  templateUrl: './result-list-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    .found {
      margin: 0 0 calc(var(--space) * 3);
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
export class ResultListWidget {
  private readonly widget = injectWidget<ResultListOptions>();
  protected readonly design = this.widget.design ?? 'rows';
  protected readonly options = readResultListOptions(this.widget.options);
  protected readonly search = injectSearch<Listing>();
}
