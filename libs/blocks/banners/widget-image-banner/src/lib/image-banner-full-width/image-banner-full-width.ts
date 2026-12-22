import { Component, input } from '@angular/core';
import { BannersAction, BannersHeading } from '@marketplace/blocks/banners/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Picture } from '@marketplace/core/media/util';
import { ImageBannerOptions } from '../image-banner-options';

/** The picture from side to side, with large words at its foot. */
@Component({
  selector: 'blocks-image-banner-full-width',
  imports: [BannersAction, BannersHeading, MediaImage],
  template: `<div class="banner">
    @if (pictures()[0]; as picture) {
      <core-media-image
        ratio="auto"
        [picture]="picture"
        [sizes]="{ phone: '100vw', desktop: '100vw' }"
      />
    }
    <div class="words">
      <blocks-banners-heading
        [heading]="options().title"
        [text]="options().text"
      />
      <blocks-banners-action
        variant="secondary"
        [label]="options().label"
        [link]="options().link"
      />
    </div>
  </div>`,
  styles: `
    .banner {
      position: relative;
      display: grid;
      align-items: end;
      min-block-size: clamp(22rem, 56cqi, 36rem);
      overflow: hidden;
      background: var(--color-text);
    }
    core-media-image {
      position: absolute;
      inset: 0;
    }
    .words {
      position: relative;
      display: grid;
      justify-items: start;
      gap: calc(var(--space) * 5);
      padding: calc(var(--space) * 24)
        clamp(calc(var(--space) * 5), 6cqi, calc(var(--space) * 16))
        clamp(calc(var(--space) * 6), 5cqi, calc(var(--space) * 12));
      background: linear-gradient(
        transparent,
        color-mix(in srgb, var(--color-text) 82%, transparent) 65%
      );
      color: var(--color-background);
      --heading-size: clamp(2rem, 1rem + 5cqi, 4.5rem);
    }
  `,
})
export class ImageBannerFullWidth {
  readonly options = input.required<ImageBannerOptions>();
  readonly pictures = input.required<readonly Picture[]>();
}
