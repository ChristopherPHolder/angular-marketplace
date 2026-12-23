import { Component, computed, inject, input } from '@angular/core';
import { Specifications } from '@marketplace/core/catalog/ui';
import { MarketStore } from '@marketplace/core/configuration/util';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MediaGallery } from '@marketplace/core/media/ui';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingCard, ListingRow } from '@marketplace/entities/listing/ui';

/** How buyers will see it: on its page, and in a list among others. */
@Component({
  selector: 'selling-listing-look',
  imports: [
    ListingCard,
    ListingRow,
    MediaGallery,
    MoneyPipe,
    Specifications,
    TextPipe,
  ],
  templateUrl: './listing-look.html',
  styleUrl: './listing-look.scss',
})
export class ListingLook {
  private readonly market = inject(MarketStore);

  readonly listing = input.required<Listing>();

  protected readonly type = computed(
    () => this.market.configuration().catalog[this.listing().type],
  );
  protected readonly paragraphs = computed(() =>
    (this.listing().description ?? '').split(/\n+/).filter(Boolean),
  );
}
