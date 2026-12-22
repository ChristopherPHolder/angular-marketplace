import { Component, computed, inject, input } from '@angular/core';
import { Field } from '@marketplace/core/catalog/ui';
import { cardAttributes } from '@marketplace/core/catalog/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Reveal } from '@marketplace/core/motion/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingTitlePipe } from '@marketplace/entities/listing/ui';
import { ProductHeroOptions } from '../product-hero-options';

/** The picture comes apart in slices, and each has something to say. */
@Component({
  selector: 'blocks-product-hero-exploded-view',
  imports: [
    Button,
    Field,
    ListingTitlePipe,
    MarketLink,
    MediaImage,
    MoneyPipe,
    Reveal,
    TextPipe,
  ],
  templateUrl: './product-hero-exploded-view.html',
  styleUrl: './product-hero-exploded-view.scss',
})
export class ProductHeroExplodedView {
  readonly options = input.required<ProductHeroOptions>();
  readonly listings = input.required<readonly Listing[]>();

  private readonly market = inject(MarketStore);
  protected readonly facts = computed(() => {
    const listing = this.listings()[0];
    const type = listing && this.market.configuration().catalog[listing.type];
    return type ? cardAttributes(type, listing.attributes, 4) : [];
  });
}
