import { Component, input } from '@angular/core';
import { HeroesTurns } from '@marketplace/blocks/heroes/ui';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { ShownSlide } from '../shown-slide';
import { SliderHeroOptions } from '../slider-hero-options';

/** One picture melts into the next, while it slowly comes closer. */
@Component({
  selector: 'blocks-slider-hero-fade',
  imports: [HeroesTurns, Icon, MarketLink, MediaImage, MoneyPipe, TextPipe],
  templateUrl: './slider-hero-fade.html',
  styleUrl: './slider-hero-fade.scss',
})
export class SliderHeroFade {
  readonly options = input.required<SliderHeroOptions>();
  readonly slides = input.required<readonly ShownSlide[]>();
}
