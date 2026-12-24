import { Component, input, output, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Picture } from '@marketplace/core/media/util';
import { Swiper, SwiperSlide } from '@marketplace/design-system/swiper';
import { Listing } from '@marketplace/entities/listing/model';
import { GalleryOptions } from '../gallery-options';
import { GalleryStage } from '../gallery-stage/gallery-stage';

/** One large picture in its column, with arrows and how many there are. */
@Component({
  selector: 'listing-gallery-one-by-one',
  imports: [GalleryStage, Swiper, SwiperSlide, TextPipe],
  template: `<ds-swiper
      itemsPerView="1"
      gap="0px"
      [dots]="false"
      [(current)]="current"
      [label]="'Pictures' | text"
      [previousLabel]="'Previous picture' | text"
      [nextLabel]="'Next picture' | text"
    >
      @for (picture of pictures(); track picture.src) {
        <ds-swiper-slide>
          <listing-gallery-stage
            [picture]="picture"
            [ratio]="options().ratio"
            [priority]="$first"
            [listingId]="$first ? listing().id : ''"
            (opened)="opened.emit($index)"
          />
        </ds-swiper-slide>
      }
    </ds-swiper>
    <span class="count" aria-hidden="true"
      >{{ current() + 1 }} / {{ pictures().length }}</span
    >`,
  styles: `
    :host {
      position: relative;
      display: block;
    }
    .count {
      position: absolute;
      inset-block-end: calc(var(--space) * 4);
      inset-inline-start: calc(var(--space) * 4);
      padding: calc(var(--space) * 1.5) calc(var(--space) * 4);
      border-radius: var(--radius);
      background: color-mix(in srgb, var(--color-surface) 85%, transparent);
      color: var(--color-text);
      font-variant-numeric: tabular-nums;
      pointer-events: none;
    }
  `,
})
export class GalleryOneByOne {
  readonly options = input.required<GalleryOptions>();
  readonly listing = input.required<Listing>();
  readonly pictures = input.required<readonly Picture[]>();
  readonly opened = output<number>();

  protected readonly current = signal(0);
}
