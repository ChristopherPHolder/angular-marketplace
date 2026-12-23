import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { Image } from '@marketplace/design-system/image';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingCollection } from '@marketplace/entities/listing/ui';
import { Seller } from '@marketplace/entities/seller/model';
import { SellerHighlight, SellerLabel } from '@marketplace/entities/seller/ui';
import { DevicePreview } from '@marketplace/selling/parts/ui';
import { ShopfrontAnswers } from '@marketplace/selling/shopfront/util';

/** The shop as buyers will see it, with what isn't saved yet. */
@Component({
  selector: 'selling-shopfront-preview',
  imports: [
    Avatar,
    DevicePreview,
    Image,
    ListingCollection,
    SellerHighlight,
    SellerLabel,
    TextPipe,
  ],
  templateUrl: './shopfront-preview.html',
  styleUrl: './shopfront-preview.scss',
})
export class ShopfrontPreview {
  readonly seller = input.required<Seller>();
  readonly answers = input.required<ShopfrontAnswers>();
  readonly featured = input<readonly Listing[]>([]);

  protected readonly shown = computed<Seller>(() => ({
    ...this.seller(),
    ...this.answers(),
  }));
}
