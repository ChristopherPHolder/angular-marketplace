import { Component, computed, inject } from '@angular/core';
import { MediaStore } from '@marketplace/blocks/media/data-access';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Picture } from '@marketplace/core/media/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  ImageBlockOptions,
  readImageBlockOptions,
} from '../image-block-options';

const RATIOS = {
  'as it is': undefined,
  wide: '21 / 9',
  square: '1',
  tall: '4 / 5',
};

/** One picture, and a line below it that says what one sees. */
@Component({
  selector: 'blocks-image-block-widget',
  imports: [MarketLink, MediaImage, TextPipe],
  template: `@if (pictures()[0]; as picture) {
    <figure>
      @if (options.link) {
        <a [coreMarketLink]="options.link"
          ><core-media-image
            [picture]="picture"
            [ratio]="ratio"
            [sizes]="{ phone: '100vw', desktop: '80vw' }"
        /></a>
      } @else {
        <core-media-image
          [picture]="picture"
          [ratio]="ratio"
          [sizes]="{ phone: '100vw', desktop: '80vw' }"
        />
      }
      @if (options.caption) {
        <figcaption>{{ options.caption | text }}</figcaption>
      }
    </figure>
  }`,
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    figure {
      margin: 0;
    }
    a {
      display: block;
    }
    core-media-image {
      overflow: hidden;
      border-radius: var(--radius);
      background: var(--color-border);
    }
    figcaption {
      margin-block-start: calc(var(--space) * 2);
      padding-inline-start: calc(var(--space) * 3);
      border-inline-start: 3px solid var(--color-primary);
      color: var(--color-text-muted);
      font: 400 0.9375rem / 1.5 var(--font-body);
    }
    a:focus-visible {
      outline: 2px solid var(--color-focus);
      outline-offset: 3px;
    }
  `,
})
export class ImageBlockWidget {
  private readonly widget = injectWidget<ImageBlockOptions>();
  private readonly store = inject(MediaStore);
  protected readonly options = readImageBlockOptions(this.widget.options);
  private readonly newestPage = this.store.listings(() =>
    this.options.pictures.length
      ? undefined
      : { filters: { status: 'live' }, sort: '-publishedAt', pageSize: 1 },
  );
  protected readonly newest = computed(() =>
    this.newestPage.hasValue() ? (this.newestPage.value()?.items ?? []) : [],
  );
  /** The market's own, or else those of the newest listings. */
  protected readonly pictures = computed((): readonly Picture[] =>
    this.options.pictures.length
      ? this.options.pictures.map(
          ({ address, shows, width = 1600, height = 1200 }) => ({
            src: address,
            alt: shows,
            width,
            height,
          }),
        )
      : this.newest().flatMap(({ pictures }) => pictures.slice(0, 1)),
  );
  protected readonly ratio = RATIOS[this.options.shape];
}
