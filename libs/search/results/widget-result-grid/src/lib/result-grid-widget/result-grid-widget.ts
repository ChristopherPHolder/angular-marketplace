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
import { Listing } from '@marketplace/entities/listing/model';
import { LoadingMore } from '@marketplace/interactions/loading-more';
import { ResultGridLargeTiles } from '../result-grid-large-tiles/result-grid-large-tiles';
import { ResultGridMasonry } from '../result-grid-masonry/result-grid-masonry';
import {
  ResultGridOptions,
  readResultGridOptions,
} from '../result-grid-options';
import { ResultGridSkeleton } from '../result-grid-skeleton/result-grid-skeleton';
import { ResultGridSmallTiles } from '../result-grid-small-tiles/result-grid-small-tiles';

/** What a search found, as pictures beside each other. */
@Component({
  selector: 'search-result-grid-widget',
  imports: [
    Button,
    EmptyState,
    ErrorMessage,
    ListPages,
    LoadingMore,
    ResultGridLargeTiles,
    ResultGridMasonry,
    ResultGridSkeleton,
    ResultGridSmallTiles,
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
  protected readonly search = injectSearch<Listing>();
}
