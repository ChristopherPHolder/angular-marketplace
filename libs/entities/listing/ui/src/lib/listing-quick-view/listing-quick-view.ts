import { Component, computed, inject, model } from '@angular/core';
import { CardAttributes } from '@marketplace/core/catalog/ui';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Dialog } from '@marketplace/design-system/dialog';
import { Listing, listingPrice } from '@marketplace/entities/listing/model';
import { PriceLabel } from '@marketplace/entities/price/ui';
import { ListingPictures } from '../listing-pictures/listing-pictures';
import { ListingTitlePipe } from '../listing-title-pipe';

/** What matters about a listing, above the page somebody is on. Open while there is one. */
@Component({
  selector: 'entity-listing-quick-view',
  imports: [
    Button,
    CardAttributes,
    Dialog,
    ListingPictures,
    ListingTitlePipe,
    MarketLink,
    PriceLabel,
    TextPipe,
  ],
  template: `@if (listing(); as shown) {
    <ds-dialog
      size="large"
      [open]="true"
      [heading]="shown | listingTitle"
      [closeLabel]="'Close' | text"
      (openChange)="close($event)"
    >
      <div class="about">
        <entity-listing-pictures [listing]="firstPictures()" />
        <entity-price-label [price]="price()!" />
        @if (type(); as type) {
          <core-card-attributes
            [type]="type"
            [values]="shown.attributes"
            [limit]="8"
          />
        }
        @if (shown.description; as description) {
          <p>{{ description }}</p>
        }
      </div>
      <!-- eslint-disable-next-line @angular-eslint/template/click-events-have-key-events, @angular-eslint/template/interactive-supports-focus -- a link has both -->
      <a
        slot="actions"
        dsButton
        [coreMarketLink]="'listing/details/' + shown.id"
        (click)="close(false)"
        >{{ 'See all of it' | text }}</a
      >
    </ds-dialog>
  }`,
  styles: `
    .about {
      display: grid;
      gap: calc(var(--space) * 4);
    }
    entity-price-label {
      font-size: 1.375rem;
    }
    p {
      display: -webkit-box;
      overflow: hidden;
      margin: 0;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 6;
      white-space: pre-line;
    }
  `,
})
export class ListingQuickView {
  readonly listing = model<Listing>();

  private readonly market = inject(MarketStore).configuration;
  protected readonly price = computed(() => {
    const listing = this.listing();
    return listing && listingPrice(listing);
  });
  protected readonly type = computed(
    () => this.market().catalog[this.listing()?.type ?? ''],
  );
  /** One large and one row. The page about it has all of them. */
  protected readonly firstPictures = computed(() => {
    const listing = this.listing() as Listing;
    return { ...listing, pictures: listing.pictures.slice(0, 5) };
  });

  protected close(isOpen: boolean): void {
    if (!isOpen) this.listing.set(undefined);
  }
}
