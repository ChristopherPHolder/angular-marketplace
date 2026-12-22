import { Component, input } from '@angular/core';
import { BannersAction, BannersHeading } from '@marketplace/blocks/banners/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Picture } from '@marketplace/core/media/util';
import { ImageBannerOptions } from '../image-banner-options';

/**
 * Two pictures of different sizes that overlap, and words in the corner they
 * leave.
 */
@Component({
  selector: 'blocks-image-banner-two-images',
  imports: [BannersAction, BannersHeading, MediaImage],
  template: `<div class="banner">
    <div class="large">
      @if (pictures()[0]; as picture) {
        <core-media-image
          ratio="auto"
          [picture]="picture"
          [sizes]="{ phone: '100vw', desktop: '50vw' }"
        />
      }
    </div>
    <div class="small">
      @if (pictures()[1]; as picture) {
        <core-media-image
          ratio="auto"
          [picture]="picture"
          [sizes]="{ phone: '100vw', desktop: '30vw' }"
        />
      }
    </div>
    <div class="words">
      <blocks-banners-heading
        [heading]="options().title"
        [text]="options().text"
      />
      <blocks-banners-action
        [label]="options().label"
        [link]="options().link"
      />
    </div>
  </div>`,
  styles: `
    .banner {
      display: grid;
      grid-template-columns: repeat(12, minmax(0, 1fr));
      color: var(--color-text);
    }
    .large,
    .small {
      overflow: hidden;
      border-radius: var(--radius);
      background: var(--color-border);
    }
    .large {
      grid-area: 1 / 1 / 3 / 9;
      aspect-ratio: 4 / 5;
    }
    .small {
      grid-area: 2 / 7 / 4 / 13;
      aspect-ratio: 1;
      align-self: end;
      border: calc(var(--space) * 2) solid var(--color-background);
    }
    core-media-image {
      block-size: 100%;
    }
    .words {
      grid-area: 4 / 1 / 5 / 13;
      display: grid;
      justify-items: start;
      gap: calc(var(--space) * 4);
      padding-block-start: calc(var(--space) * 6);
      --heading-size: clamp(1.75rem, 1rem + 3cqi, 3rem);
    }
    @container (width >= 40rem) {
      .banner {
        grid-template-rows: auto calc(var(--space) * 28);
        align-items: start;
      }
      .large {
        grid-area: 1 / 1 / 3 / 7;
        aspect-ratio: 5 / 4;
      }
      .small {
        grid-area: 1 / 6 / 3 / 9;
        inline-size: 100%;
        border-width: calc(var(--space) * 3);
      }
      .words {
        grid-area: 1 / 9 / 2 / 13;
        align-self: center;
        padding: 0 0 0 calc(var(--space) * 8);
      }
    }
  `,
})
export class ImageBannerTwoImages {
  readonly options = input.required<ImageBannerOptions>();
  readonly pictures = input.required<readonly Picture[]>();
}
