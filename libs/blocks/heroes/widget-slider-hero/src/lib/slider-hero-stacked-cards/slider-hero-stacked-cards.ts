import { Component, input } from '@angular/core';
import { HeroesTurns } from '@marketplace/blocks/heroes/ui';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { ShownSlide } from '../shown-slide';
import { SliderHeroOptions } from '../slider-hero-options';

/** A pile of cards. The one on top flies off and goes to the bottom. */
@Component({
  selector: 'blocks-slider-hero-stacked-cards',
  imports: [HeroesTurns, Icon, MarketLink, MediaImage, MoneyPipe, TextPipe],
  templateUrl: './slider-hero-stacked-cards.html',
  styleUrl: './slider-hero-stacked-cards.scss',
})
export class SliderHeroStackedCards {
  readonly options = input.required<SliderHeroOptions>();
  readonly slides = input.required<readonly ShownSlide[]>();
}
