import { Component, computed, input } from '@angular/core';
import { SpeculativeLink } from '@rx-angular/speculative-link';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Picture } from '@marketplace/core/media/util';
import { ScrolledThrough } from '@marketplace/core/motion/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingPricePipe } from '@marketplace/entities/listing/ui';
import { ProductHeroOptions } from '../product-hero-options';

/** How many pictures tell it when the market wrote nothing about them. */
const USUAL = 4;

/** A picture, and what there is to say about it. */
interface Scene {
  readonly picture: Picture;
  readonly title?: string;
  readonly text?: string;
}

/**
 * One thing fills the window, in the strong color of the market. While people
 * scroll, each picture is drawn up over the one before, with a few words about
 * it. CSS does all of that, from how far they are.
 */
@Component({
  selector: 'blocks-product-hero-scrolled',
  imports: [
    Button,
    ListingPricePipe,
    MarketLink,
    MediaImage,
    ScrolledThrough,
    SpeculativeLink,
    TextPipe,
  ],
  templateUrl: './product-hero-scrolled.html',
  styleUrl: './product-hero-scrolled.scss',
  host: { '[style.--scenes]': 'scenes().length' },
})
export class ProductHeroScrolled {
  readonly options = input.required<ProductHeroOptions>();
  readonly listing = input.required<Listing>();

  protected readonly scenes = computed((): readonly Scene[] => {
    const { pictures } = this.listing();
    const { points } = this.options();
    if (!points.length) {
      return pictures.slice(0, USUAL).map((picture) => ({ picture }));
    }
    return points.flatMap(({ title, text, picture: number }, index) => {
      const picture = pictures[(Number(number) || index + 1) - 1];
      return picture ? [{ picture, title, text }] : [];
    });
  });
}
