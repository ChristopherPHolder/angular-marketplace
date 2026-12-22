import { Component, input } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Swiper, SwiperSlide } from '@marketplace/design-system/swiper';
import { MovingCarousel } from '@marketplace/interactions/moving-a-carousel';
import { ShownSlide } from '../shown-slide';

/**
 * Wide cards side by side, moved with a finger, the arrows or the keyboard.
 */
@Component({
  selector: 'blocks-slider-hero-slide',
  imports: [
    MarketLink,
    MediaImage,
    MoneyPipe,
    MovingCarousel,
    Swiper,
    SwiperSlide,
    TextPipe,
  ],
  templateUrl: './slider-hero-slide.html',
  styles: `
    a {
      display: grid;
      grid-template-rows: auto 1fr;
      block-size: 100%;
      overflow: hidden;
      border-radius: calc(var(--radius) * 2);
      background: var(--color-surface);
      color: var(--color-text);
      text-decoration: none;
    }
    core-media-image {
      aspect-ratio: 4 / 3;
    }
    .words {
      display: grid;
      align-content: center;
      gap: calc(var(--space) * 2);
      padding: calc(var(--space) * 5);
      font: 400 1.0625rem var(--font-body);
    }
    b {
      font: 700 clamp(1.5rem, 1rem + 2.6cqi, 3rem) / 1.1 var(--font-heading);
      letter-spacing: -0.02em;
      text-wrap: balance;
    }
    a:focus-visible {
      outline: 2px solid var(--color-focus);
      outline-offset: 3px;
    }
    @container (width >= 40rem) {
      a {
        grid-template: 1fr / 1.6fr 1fr;
      }
      core-media-image {
        aspect-ratio: auto;
        min-block-size: clamp(20rem, 38cqi, 30rem);
      }
      .words {
        padding: calc(var(--space) * 8);
      }
    }
  `,
})
export class SliderHeroSlide {
  readonly slides = input.required<readonly ShownSlide[]>();
}
