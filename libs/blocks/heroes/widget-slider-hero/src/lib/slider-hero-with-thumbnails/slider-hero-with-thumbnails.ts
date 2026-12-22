import { Component, input } from '@angular/core';
import { HeroesTurns } from '@marketplace/blocks/heroes/ui';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { ShownSlide } from '../shown-slide';
import { SliderHeroOptions } from '../slider-hero-options';

/** A large picture, and small ones beside it to choose from. */
@Component({
  selector: 'blocks-slider-hero-with-thumbnails',
  imports: [HeroesTurns, MarketLink, MediaImage, MoneyPipe, TextPipe],
  templateUrl: './slider-hero-with-thumbnails.html',
  styleUrl: './slider-hero-with-thumbnails.scss',
})
export class SliderHeroWithThumbnails {
  readonly options = input.required<SliderHeroOptions>();
  readonly slides = input.required<readonly ShownSlide[]>();
}
