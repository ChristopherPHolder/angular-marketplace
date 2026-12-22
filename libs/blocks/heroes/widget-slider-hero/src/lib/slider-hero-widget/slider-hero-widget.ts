import { Component, computed, inject } from '@angular/core';
import { HeroesStore } from '@marketplace/blocks/heroes/data-access';
import { injectWidget } from '@marketplace/core/widgets/util';
import { listingTitle } from '@marketplace/entities/listing/model';
import { ShownSlide } from '../shown-slide';
import { SliderHeroFade } from '../slider-hero-fade/slider-hero-fade';
import {
  SliderHeroOptions,
  readSliderHeroOptions,
} from '../slider-hero-options';
import { SliderHeroSkeleton } from '../slider-hero-skeleton/slider-hero-skeleton';
import { SliderHeroSlide } from '../slider-hero-slide/slider-hero-slide';
import { SliderHeroStackedCards } from '../slider-hero-stacked-cards/slider-hero-stacked-cards';
import { SliderHeroWithProgress } from '../slider-hero-with-progress/slider-hero-with-progress';
import { SliderHeroWithThumbnails } from '../slider-hero-with-thumbnails/slider-hero-with-thumbnails';

/**
 * A few things that take turns at the top of a page: what the market wrote, or
 * else what people save most.
 */
@Component({
  selector: 'blocks-slider-hero-widget',
  imports: [
    SliderHeroFade,
    SliderHeroSkeleton,
    SliderHeroSlide,
    SliderHeroStackedCards,
    SliderHeroWithProgress,
    SliderHeroWithThumbnails,
  ],
  templateUrl: './slider-hero-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
  `,
})
export class SliderHeroWidget {
  private readonly widget = injectWidget<SliderHeroOptions>();
  private readonly store = inject(HeroesStore);
  protected readonly design = this.widget.design ?? 'fade';
  protected readonly options = readSliderHeroOptions(this.widget.options);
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
          title: listingTitle(listing),
          text: '',
          price: listing.price,
          link: 'listing/details/' + listing.id,
          picture: listing.pictures[0],
        })),
  );
}
