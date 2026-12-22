import { Component, computed, inject, input, signal } from '@angular/core';
import { Field } from '@marketplace/core/catalog/ui';
import { cardAttributes } from '@marketplace/core/catalog/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingTitlePipe } from '@marketplace/entities/listing/ui';
import { ProductHeroOptions } from '../product-hero-options';

/** In per cent of the picture, from the start and the top. */
const SPOTS = [
  { x: 28, y: 34 },
  { x: 66, y: 26 },
  { x: 76, y: 66 },
  { x: 38, y: 76 },
];

/** Points on the picture open what there is to know about it. */
@Component({
  selector: 'blocks-product-hero-hotspots',
  imports: [
    Button,
    Field,
    Icon,
    ListingTitlePipe,
    MarketLink,
    MediaImage,
    MoneyPipe,
    TextPipe,
  ],
  templateUrl: './product-hero-hotspots.html',
  styleUrl: './product-hero-hotspots.scss',
})
export class ProductHeroHotspots {
  readonly options = input.required<ProductHeroOptions>();
  readonly listings = input.required<readonly Listing[]>();

  private readonly market = inject(MarketStore);
  protected readonly facts = computed(() => {
    const listing = this.listings()[0];
    const type = listing && this.market.configuration().catalog[listing.type];
    return type ? cardAttributes(type, listing.attributes, 4) : [];
  });
  protected readonly spots = SPOTS;
  protected readonly open = signal(0);
}
