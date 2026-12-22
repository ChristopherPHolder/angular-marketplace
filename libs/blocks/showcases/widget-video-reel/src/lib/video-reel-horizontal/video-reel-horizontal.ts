import { Component, input, signal } from '@angular/core';
import { BlockHeading } from '@marketplace/blocks/parts/ui';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Swiper, SwiperSlide } from '@marketplace/design-system/swiper';
import { Video } from '@marketplace/design-system/video';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingTitlePipe } from '@marketplace/entities/listing/ui';
import { MovingCarousel } from '@marketplace/interactions/moving-a-carousel';
import { VideoReelOptions } from '../video-reel-options';

/** A cinema: one wide video to play, and the others in a row below it. */
@Component({
  selector: 'blocks-video-reel-horizontal',
  imports: [
    BlockHeading,
    Icon,
    ListingTitlePipe,
    MarketLink,
    MediaImage,
    MoneyPipe,
    MovingCarousel,
    Swiper,
    SwiperSlide,
    TextPipe,
    Video,
  ],
  templateUrl: './video-reel-horizontal.html',
  styles: `
    .cinema {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: calc(var(--space) * 4);
      padding: clamp(calc(var(--space) * 4), 4cqi, calc(var(--space) * 10));
      border-radius: var(--radius);
      background: var(--color-text);
      color: var(--color-background);
    }
    .about {
      justify-self: start;
      display: inline-flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 2);
      min-block-size: 44px;
      color: inherit;
      font: 400 1.125rem var(--font-body);
    }
    button {
      position: relative;
      display: grid;
      place-items: center;
      inline-size: 100%;
      aspect-ratio: 16 / 9;
      padding: 0;
      overflow: hidden;
      border: 3px solid transparent;
      border-radius: var(--radius);
      background: var(--color-border);
      color: var(--color-text);
      cursor: pointer;
    }
    button[aria-pressed='true'] {
      border-color: var(--color-primary);
    }
    button core-media-image {
      position: absolute;
      inset: 0;
    }
    button ds-icon {
      position: relative;
      padding: calc(var(--space) * 1.5);
      border-radius: 50%;
      background: var(--color-surface);
    }
    a:focus-visible {
      outline: 2px solid currentcolor;
      outline-offset: 3px;
    }
    button:focus-visible {
      outline: 3px solid var(--color-focus);
      outline-offset: -3px;
    }
  `,
})
export class VideoReelHorizontal {
  readonly options = input.required<VideoReelOptions>();
  readonly listings = input.required<readonly Listing[]>();

  protected readonly chosen = signal(0);
}
