import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import {
  Swiper as DesignSystemSwiper,
  SwiperSlide,
} from '@marketplace/design-system/swiper';
import { DISTANCES, LayoutItem } from '@marketplace/core/layout/util';
import { SWIPER_OPTIONS } from '../swiper-options';

/** A row to swipe through, or to go through with its buttons. */
@Component({
  selector: 'layout-swiper',
  imports: [DesignSystemSwiper, NgTemplateOutlet, SwiperSlide, TextPipe],
  template: `
    <ds-swiper
      [label]="'{count} items' | text: { count: items().length }"
      [previousLabel]="'Previous' | text"
      [nextLabel]="'Next' | text"
      [pauseLabel]="'Pause' | text"
      [playLabel]="'Play' | text"
      [itemsPerView]="options().perViewOnPhone"
      [itemsPerViewWide]="options().perView"
      [gap]="'calc(var(--space) * ' + distances[options().gap] + ')'"
      [dots]="options().dots"
      [autoplay]="options().everySeconds * 1000"
    >
      @for (item of items(); track item.id) {
        <ds-swiper-slide>
          <ng-container [ngTemplateOutlet]="item.content" />
        </ds-swiper-slide>
      }
    </ds-swiper>
  `,
  styles: ':host { display: block; min-inline-size: 0; }',
})
export class Swiper {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input(SWIPER_OPTIONS.standard, {
    transform: SWIPER_OPTIONS.read,
  });

  protected readonly distances = DISTANCES;
}
