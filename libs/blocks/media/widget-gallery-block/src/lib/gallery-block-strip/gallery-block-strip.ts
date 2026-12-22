import { Component, input, output } from '@angular/core';
import { BlockHeading } from '@marketplace/blocks/parts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Picture } from '@marketplace/core/media/util';
import { Swiper, SwiperSlide } from '@marketplace/design-system/swiper';
import { MovingCarousel } from '@marketplace/interactions/moving-a-carousel';
import { GalleryBlockOptions } from '../gallery-block-options';

/** All of one height, side by side in their own width, to push along. */
@Component({
  selector: 'blocks-gallery-block-strip',
  imports: [
    BlockHeading,
    MediaImage,
    MovingCarousel,
    Swiper,
    SwiperSlide,
    TextPipe,
  ],
  templateUrl: './gallery-block-strip.html',
  styles: `
    blocks-block-heading {
      margin-block-end: calc(var(--space) * 4);
      color: var(--color-text);
    }
    button {
      display: block;
      inline-size: 100%;
      block-size: clamp(16rem, 34cqi, 28rem);
      overflow: hidden;
      padding: 0;
      border: 0;
      border-radius: var(--radius);
      background: var(--color-border);
      cursor: zoom-in;
    }
    button:focus-visible {
      outline: 3px solid var(--color-focus);
      outline-offset: -3px;
    }
    core-media-image {
      block-size: 100%;
    }
  `,
})
export class GalleryBlockStrip {
  readonly options = input.required<GalleryBlockOptions>();
  readonly pictures = input.required<readonly Picture[]>();
  readonly opened = output<number>();
}
