import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options, forScreen } from '@marketplace/core/configuration/util';
import { LayoutItem } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { GAP_SIZES, readSwiperOptions } from '../swiper-options';
import { SwiperTrack } from '../swiper-track';

/** One widget and a bit of the next. Swiping snaps, and the buttons below do the same. */
@Component({
  selector: 'layout-swiper-phone',
  imports: [NgTemplateOutlet, SwiperTrack, TextPipe],
  templateUrl: './swiper-phone.html',
  styleUrl: './swiper-phone.scss',
  host: { '[style.--gap]': 'gap()', '[style.--per-view]': 'perView()' },
})
export class SwiperPhone {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readSwiperOptions(this.options()),
  );
  protected readonly gap = computed(() => GAP_SIZES[this.settings().gap]);
  protected readonly perView = computed(() =>
    forScreen(this.settings().perView, 'phone'),
  );
}
