import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ListingCollection } from '@marketplace/entities/listing/ui';
import { SavedSearchesStore } from '@marketplace/search/saved-searches/data-access';
import {
  NewMatchesOptions,
  readNewMatchesOptions,
} from '../new-matches-options';

/** The newest things that fit what somebody saved. */
@Component({
  selector: 'search-new-matches-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    Link,
    ListingCollection,
    LoadingState,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './new-matches-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((listings.hasValue() && !listings.value().items.length))`,
  },
})
export class NewMatchesWidget {
  private readonly widget = injectWidget<NewMatchesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SavedSearchesStore);
  protected readonly design = this.widget.design ?? 'rows';
  protected readonly options = readNewMatchesOptions(this.widget.options);
  protected readonly listings = this.store.listings(() => ({
    sort: '-publishedAt',
    filters: { status: 'live' },
    pageSize: this.options.count,
  }));
  protected readonly like = this.design === 'carousel' ? 'carousel' : 'rows';
}
