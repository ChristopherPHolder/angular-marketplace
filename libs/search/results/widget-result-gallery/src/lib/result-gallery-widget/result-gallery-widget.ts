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
import {
  ResultGalleryOptions,
  readResultGalleryOptions,
} from '../result-gallery-options';
import { ResultGallerySkeleton } from '../result-gallery-skeleton/result-gallery-skeleton';
import { ResultGallerySwipeDeck } from '../result-gallery-swipe-deck/result-gallery-swipe-deck';
import { ResultGalleryWall } from '../result-gallery-wall/result-gallery-wall';

/** What a search found, for people who decide with their eyes. */
@Component({
  selector: 'search-result-gallery-widget',
  imports: [
    Button,
    EmptyState,
    ErrorMessage,
    ListPages,
    LoadingMore,
    ResultGallerySkeleton,
    ResultGallerySwipeDeck,
    ResultGalleryWall,
    TextPipe,
  ],
  providers: [provideSharedSearch()],
  templateUrl: './result-gallery-widget.html',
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
export class ResultGalleryWidget {
  private readonly widget = injectWidget<ResultGalleryOptions>();
  protected readonly design = this.widget.design ?? 'swipe-deck';
  protected readonly options = readResultGalleryOptions(this.widget.options);
  protected readonly search = injectSearch<Listing>();
}
