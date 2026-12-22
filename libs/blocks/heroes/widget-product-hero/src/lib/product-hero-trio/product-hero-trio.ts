import { Component, input } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingTitlePipe } from '@marketplace/entities/listing/ui';
import { ProductHeroOptions } from '../product-hero-options';

/**
 * Three things on a podium. The first one stands higher and has the button.
 */
@Component({
  selector: 'blocks-product-hero-trio',
  imports: [
    Button,
    ListingTitlePipe,
    MarketLink,
    MediaImage,
    MoneyPipe,
    TextPipe,
  ],
  templateUrl: './product-hero-trio.html',
  styleUrl: './product-hero-trio.scss',
})
export class ProductHeroTrio {
  readonly options = input.required<ProductHeroOptions>();
  readonly listings = input.required<readonly Listing[]>();
}
