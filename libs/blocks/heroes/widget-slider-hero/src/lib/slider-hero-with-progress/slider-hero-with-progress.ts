import { Component, input } from '@angular/core';
import { HeroesTurns } from '@marketplace/blocks/heroes/ui';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { ShownSlide } from '../shown-slide';
import { SliderHeroOptions } from '../slider-hero-options';

/**
 * Names in a row below the picture. A line fills up above the one that shows.
 */
@Component({
  selector: 'blocks-slider-hero-with-progress',
  imports: [HeroesTurns, MarketLink, MediaImage, MoneyPipe, TextPipe],
  templateUrl: './slider-hero-with-progress.html',
  styleUrl: './slider-hero-with-progress.scss',
})
export class SliderHeroWithProgress {
  readonly options = input.required<SliderHeroOptions>();
  readonly slides = input.required<readonly ShownSlide[]>();
}
