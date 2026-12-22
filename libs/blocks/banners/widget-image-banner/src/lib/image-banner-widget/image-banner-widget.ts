import { Component, computed, inject } from '@angular/core';
import { BannersStore } from '@marketplace/blocks/banners/data-access';
import { Picture } from '@marketplace/core/media/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { ImageBannerFullWidth } from '../image-banner-full-width/image-banner-full-width';
import {
  ImageBannerOptions,
  readImageBannerOptions,
} from '../image-banner-options';
import { ImageBannerOverlay } from '../image-banner-overlay/image-banner-overlay';
import { ImageBannerSplit } from '../image-banner-split/image-banner-split';

/** A picture with a few words and one button. */
@Component({
  selector: 'blocks-image-banner-widget',
  imports: [ImageBannerFullWidth, ImageBannerOverlay, ImageBannerSplit],
  template: `@switch (design) {
    @case ('split') {
      <blocks-image-banner-split [options]="options" [pictures]="pictures()" />
    }
    @case ('overlay') {
      <blocks-image-banner-overlay
        [options]="options"
        [pictures]="pictures()"
      />
    }
    @default {
      <blocks-image-banner-full-width
        [options]="options"
        [pictures]="pictures()"
      />
    }
  }`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
  `,
})
export class ImageBannerWidget {
  private readonly widget = injectWidget<ImageBannerOptions>();
  private readonly store = inject(BannersStore);
  protected readonly design = this.widget.design ?? 'full-width';
  protected readonly options = readImageBannerOptions(this.widget.options);
  private readonly newestPage = this.store.listings(() =>
    this.options.pictures.length
      ? undefined
      : { filters: { status: 'live' }, sort: '-publishedAt', pageSize: 2 },
  );
  protected readonly newest = computed(() =>
    this.newestPage.hasValue() ? (this.newestPage.value()?.items ?? []) : [],
  );
  /** The market's own, or else those of the newest listings. */
  protected readonly pictures = computed((): readonly Picture[] =>
    this.options.pictures.length
      ? this.options.pictures.map(({ address, shows }) => ({
          src: address,
          alt: shows,
          width: 1600,
          height: 1200,
        }))
      : this.newest().flatMap(({ pictures }) => pictures.slice(0, 1)),
  );
}
