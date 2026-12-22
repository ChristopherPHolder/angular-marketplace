import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { SavedStore } from '@marketplace/discovery/saved/data-access';
import { FavouritesStripCarousel } from '../favourites-strip-carousel/favourites-strip-carousel';
import { FavouritesStripCompact } from '../favourites-strip-compact/favourites-strip-compact';
import { FavouritesStripFull } from '../favourites-strip-full/favourites-strip-full';
import {
  FavouritesStripOptions,
  readFavouritesStripOptions,
} from '../favourites-strip-options';
import { FavouritesStripRows } from '../favourites-strip-rows/favourites-strip-rows';
import { FavouritesStripSkeleton } from '../favourites-strip-skeleton/favourites-strip-skeleton';
import { FavouritesStripTable } from '../favourites-strip-table/favourites-strip-table';

/** What somebody saved, with today’s price. */
@Component({
  selector: 'discovery-favourites-strip-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    FavouritesStripCarousel,
    FavouritesStripCompact,
    FavouritesStripFull,
    FavouritesStripRows,
    FavouritesStripSkeleton,
    FavouritesStripTable,
    Link,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './favourites-strip-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
    a[dsLink] {
      display: inline-block;
      margin-block-start: calc(var(--space) * 4);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((listings.hasValue() && !shown().length))`,
  },
})
export class FavouritesStripWidget {
  private readonly widget = injectWidget<FavouritesStripOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SavedStore);
  protected readonly design = this.widget.design ?? 'full';
  protected readonly options = readFavouritesStripOptions(this.widget.options);
  protected readonly listings = this.store.list();
  protected readonly shown = computed(() =>
    (this.listings.hasValue() ? (this.listings.value() ?? []) : []).slice(
      0,
      this.options.count,
    ),
  );
}
