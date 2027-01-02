import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { ArrangementName } from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import {
  ListingCollection,
  chosenCard,
} from '@marketplace/entities/listing/ui';
import { SellersStore } from '@marketplace/listing/sellers/data-access';
import {
  MoreFromThisSellerOptions,
  readMoreFromThisSellerOptions,
} from '../more-from-this-seller-options';

/** The arrangement of each design. */
const LIKE: Readonly<Record<string, ArrangementName>> = {
  rows: 'rows',
  carousel: 'carousel',
  grid: 'grid',
};

/** What else whoever sells this has to offer. */
@Component({
  selector: 'listing-more-from-this-seller-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    ListingCollection,
    LoadingState,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './more-from-this-seller-widget.html',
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
    .count {
      display: inline-block;
      min-inline-size: 1.75em;
      margin-inline-start: calc(var(--space) * 3);
      padding: 0.25em 0.5em;
      border-radius: 999px;
      background: var(--color-button, var(--color-primary));
      color: var(--color-on-button, var(--color-on-primary));
      font: 600 0.875rem / 1.25 var(--font-body);
      text-align: center;
      vertical-align: middle;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && (!subject || (listings.hasValue() && !others().length))`,
  },
})
export class MoreFromThisSellerWidget {
  private readonly widget = injectWidget<MoreFromThisSellerOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SellersStore);
  protected readonly offered = this.store.listing(() =>
    this.widget.context['sellerId']
      ? undefined
      : this.widget.context['listingId'],
  );
  private readonly sellerId = computed(
    () =>
      this.widget.context['sellerId'] ??
      (this.offered.hasValue() ? this.offered.value()?.sellerId : undefined),
  );
  protected readonly subject =
    this.widget.context['sellerId'] ?? this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'rows';
  protected readonly options = readMoreFromThisSellerOptions(
    this.widget.options,
  );
  protected readonly card = chosenCard(this.options.card);
  protected readonly listings = this.store.listings(() => {
    const sellerId = this.sellerId();
    return sellerId
      ? {
          sort: '-publishedAt',
          filters: { status: 'live', sellerId },
          pageSize: this.options.count + 1,
        }
      : undefined;
  });
  protected readonly others = computed(() =>
    (this.listings.hasValue() ? (this.listings.value()?.items ?? []) : [])
      .filter(({ id }) => id !== this.widget.context['listingId'])
      .slice(0, this.options.count),
  );
  /** All of them, also those that don't fit, but not the one people look at. */
  protected readonly total = computed(() => {
    const all = this.listings.hasValue()
      ? (this.listings.value()?.total ?? 0)
      : 0;
    return this.widget.context['listingId'] ? Math.max(0, all - 1) : all;
  });
  protected readonly like = LIKE[this.design] ?? 'rows';
}
