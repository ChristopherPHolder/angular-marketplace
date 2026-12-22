import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { Options, forScreen } from '@marketplace/core/configuration/util';
import { LayoutItem } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { GAP_SIZES, readSwiperOptions } from '../swiper-options';
import { SwiperTrack } from '../swiper-track';

/** Several widgets in a row, with round buttons at the sides that move a whole view at a time. */
@Component({
  selector: 'layout-swiper-desktop',
  imports: [NgTemplateOutlet, SwiperTrack, TextPipe],
  templateUrl: './swiper-desktop.html',
  styleUrl: './swiper-desktop.scss',
  host: { '[style.--gap]': 'gap()', '[style.--per-view]': 'perView()' },
})
export class SwiperDesktop {
  readonly items = input.required<readonly LayoutItem[]>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readSwiperOptions(this.options()),
  );
  protected readonly gap = computed(() => GAP_SIZES[this.settings().gap]);
  protected readonly perView = computed(() =>
    forScreen(this.settings().perView, 'desktop'),
  );
}
