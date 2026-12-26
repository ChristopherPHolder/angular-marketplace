import { Component, computed, inject } from '@angular/core';
import { HeroesStore } from '@marketplace/blocks/heroes/data-access';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Icon } from '@marketplace/design-system/icon';
import { Turns } from '@marketplace/design-system/turns';
import { LISTING_KIND } from '@marketplace/entities/listing/model';
import { ShownSlide } from '../shown-slide';
import {
  SliderHeroOptions,
  readSliderHeroOptions,
} from '../slider-hero-options';

/**
 * A few things that take turns at the top of a page: what the market wrote, or
 * else what people save most.
 */
@Component({
  selector: 'blocks-slider-hero-widget',
  imports: [Icon, MarketLink, MediaImage, MoneyPipe, TextPipe, Turns],
  templateUrl: './slider-hero-widget.html',
  styleUrl: './slider-hero-widget.scss',
  host: { '[class.banner]': 'isBanner' },
})
export class SliderHeroWidget {
  private readonly widget = injectWidget<SliderHeroOptions>();
  private readonly store = inject(HeroesStore);
  protected readonly options = readSliderHeroOptions(this.widget.options);
  /** Low, with the words beside the thing: a page goes on right below it. */
  protected readonly isBanner = this.widget.design === 'banner';
  private readonly listingsPage = this.store.listings(() =>
    this.options.slides.length
      ? undefined
      : {
          filters: { status: 'live' },
          sort: '-favorites',
          pageSize: this.options.count,
        },
  );
  protected readonly listings = computed(() =>
    this.listingsPage.hasValue()
      ? (this.listingsPage.value()?.items ?? [])
      : [],
  );
  protected readonly slides = computed((): readonly ShownSlide[] =>
    this.options.slides.length
      ? this.options.slides.map(({ title, text, link, picture }, index) => ({
          id: String(index),
          title,
          text,
          link,
          picture: picture
            ? { src: picture, alt: '', width: 1600, height: 900 }
            : undefined,
        }))
      : this.listings().map((listing) => ({
          id: listing.id,
          title: LISTING_KIND.titleOf(listing),
          text: '',
          price: listing.price,
          link: 'listing/details/' + listing.id,
          picture: listing.pictures[0],
        })),
  );
}
