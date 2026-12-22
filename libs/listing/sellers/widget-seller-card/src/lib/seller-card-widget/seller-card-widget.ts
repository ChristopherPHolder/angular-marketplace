import { Component, computed, inject } from '@angular/core';
import { Actions } from '@marketplace/core/actions/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MapPlace } from '@marketplace/core/maps/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { SellersStore } from '@marketplace/listing/sellers/data-access';
import { SellerCardBanner } from '../seller-card-banner/seller-card-banner';
import { SellerCardCompact } from '../seller-card-compact/seller-card-compact';
import { SellerCardDetailed } from '../seller-card-detailed/seller-card-detailed';
import {
  SellerCardOptions,
  readSellerCardOptions,
} from '../seller-card-options';
import { SellerCardSkeleton } from '../seller-card-skeleton/seller-card-skeleton';
import { SellerCardWithMap } from '../seller-card-with-map/seller-card-with-map';

/** Who sells it, what others think of them, and a way to write to them. */
@Component({
  selector: 'listing-seller-card-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    SellerCardBanner,
    SellerCardCompact,
    SellerCardDetailed,
    SellerCardSkeleton,
    SellerCardWithMap,
    TextPipe,
  ],
  templateUrl: './seller-card-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
  `,
  host: { '[hidden]': `options.whenEmpty === 'hide' && (!subject)` },
})
export class SellerCardWidget {
  private readonly widget = injectWidget<SellerCardOptions>();
  private readonly store = inject(SellersStore);
  private readonly offered = this.store.listing(() =>
    this.widget.context['sellerId']
      ? undefined
      : this.widget.context['listingId'],
  );
  private readonly sellerId = computed(
    () =>
      this.widget.context['sellerId'] ??
      (this.offered.hasValue() ? this.offered.value()?.sellerId : undefined),
  );
  private readonly actions = inject(Actions);
  protected readonly subject =
    this.widget.context['sellerId'] ?? this.widget.context['listingId'];
  protected readonly design = this.widget.design ?? 'compact';
  protected readonly options = readSellerCardOptions(this.widget.options);
  protected readonly seller = this.store.one(() => this.sellerId());
  protected readonly canWrite = computed(() =>
    this.actions.isAvailable('message.start'),
  );
  /** Where the listing is, which is as close as sellers want it. */
  protected readonly place = computed((): MapPlace | undefined => {
    const listing = this.offered.hasValue() ? this.offered.value() : undefined;
    return (
      listing && {
        id: listing.id,
        label: listing.location.city,
        coordinates: listing.location.coordinates,
      }
    );
  });

  protected write(): void {
    const params = {
      sellerId: this.sellerId() ?? '',
      listingId: this.widget.context['listingId'] ?? '',
    };
    void this.actions.run({ name: 'message.start', params });
  }
}
