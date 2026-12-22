import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { RecommendationsStore } from '@marketplace/discovery/recommendations/data-access';
import { SimilarListingsCarousel } from '../similar-listings-carousel/similar-listings-carousel';
import { SimilarListingsComparison } from '../similar-listings-comparison/similar-listings-comparison';
import { SimilarListingsGrid } from '../similar-listings-grid/similar-listings-grid';
import { SimilarListingsList } from '../similar-listings-list/similar-listings-list';
import {
  SimilarListingsOptions,
  readSimilarListingsOptions,
} from '../similar-listings-options';
import { SimilarListingsSkeleton } from '../similar-listings-skeleton/similar-listings-skeleton';

/** Others of the same kind, for people who aren’t sure yet. */
@Component({
  selector: 'discovery-similar-listings-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    SimilarListingsCarousel,
    SimilarListingsComparison,
    SimilarListingsGrid,
    SimilarListingsList,
    SimilarListingsSkeleton,
    TextPipe,
  ],
  templateUrl: './similar-listings-widget.html',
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
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && (!listingId || (one.hasValue() && listings.hasValue() && !others().length))`,
  },
})
export class SimilarListingsWidget {
  private readonly widget = injectWidget<SimilarListingsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RecommendationsStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'carousel';
  protected readonly options = readSimilarListingsOptions(this.widget.options);
  protected readonly one = this.store.one(() => this.listingId);
  protected readonly listings = this.store.list(() => {
    const listing = this.one.hasValue() ? this.one.value() : undefined;
    return (
      listing && {
        sort: '-favorites',
        filters: { categoryId: listing.categoryId, status: 'live' },
        // One more, because the one on the page is left out.
        pageSize: this.options.count + 1,
      }
    );
  });
  protected readonly others = computed(() =>
    (this.listings.hasValue() ? (this.listings.value()?.items ?? []) : [])
      .filter(({ id }) => id !== this.listingId)
      .slice(0, this.options.count),
  );
}
