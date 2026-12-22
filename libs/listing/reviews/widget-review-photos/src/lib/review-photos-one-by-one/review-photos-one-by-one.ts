import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Picture } from '@marketplace/core/media/util';
import { Carousel, CarouselSlide } from '@marketplace/design-system/carousel';
import { ReviewPhotosOptions } from '../review-photos-options';

/** One at a time with what is on it, like in an album. */
@Component({
  selector: 'listing-review-photos-one-by-one',
  imports: [Carousel, CarouselSlide, MediaImage, TextPipe],
  template: `<ds-carousel
    [label]="options().title | text"
    [previousLabel]="'Previous picture' | text"
    [nextLabel]="'Next picture' | text"
  >
    @for (picture of pictures(); track $index) {
      <ds-carousel-slide [label]="picture.alt">
        <button
          type="button"
          [attr.aria-label]="
            'Show picture {number} in full screen'
              | text: { number: $index + 1 }
          "
          (click)="opened.emit($index)"
        >
          <core-media-image
            ratio="16 / 9"
            [picture]="picture"
            [sizes]="{ phone: '100vw', desktop: '60vw' }"
          />
        </button>
        <p>{{ picture.alt }}</p>
      </ds-carousel-slide>
    }
  </ds-carousel>`,
  styles: `
    button {
      display: block;
      inline-size: 100%;
      overflow: hidden;
      padding: 0;
      border: 0;
      border-radius: var(--radius);
      background: var(--color-border);
      cursor: zoom-in;
    }
    p {
      margin: calc(var(--space) * 2) 0 0;
      text-align: center;
    }
  `,
})
export class ReviewPhotosOneByOne {
  readonly options = input.required<ReviewPhotosOptions>();
  readonly pictures = input.required<readonly Picture[]>();
  readonly opened = output<number>();
}
