import { Component, input } from '@angular/core';
import { BannersAction, BannersHeading } from '@marketplace/blocks/banners/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Picture } from '@marketplace/core/media/util';
import { ImageBannerOptions } from '../image-banner-options';

/** Half color, half picture, with a slanted cut between them. */
@Component({
  selector: 'blocks-image-banner-split',
  imports: [BannersAction, BannersHeading, MediaImage],
  template: `<div class="banner">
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
    <div class="picture">
      @if (pictures()[0]; as picture) {
        <core-media-image
          ratio="auto"
          [picture]="picture"
          [sizes]="{ phone: '100vw', desktop: '55vw' }"
        />
      }
    </div>
  </div>`,
  styles: `
    .banner {
      display: grid;
      overflow: hidden;
      border-radius: var(--radius);
      background: var(--color-primary);
      color: var(--color-on-primary);
    }
    .words {
      display: grid;
      align-content: center;
      justify-items: start;
      gap: calc(var(--space) * 5);
      padding: calc(var(--space) * 8) calc(var(--space) * 6);
      --heading-size: clamp(1.75rem, 1rem + 3.5cqi, 3.25rem);
    }
    core-media-image {
      block-size: 100%;
    }
    @container (width < 40rem) {
      .picture {
        order: -1;
        block-size: 15rem;
        clip-path: polygon(0 0, 100% 0, 100% 84%, 0 100%);
      }
    }
    @container (width >= 40rem) {
      .banner {
        grid-template-columns: 1fr 1.15fr;
        min-block-size: 24rem;
      }
      .words {
        padding: calc(var(--space) * 12);
      }
      .picture {
        clip-path: polygon(14% 0, 100% 0, 100% 100%, 0 100%);
      }
    }
  `,
})
export class ImageBannerSplit {
  readonly options = input.required<ImageBannerOptions>();
  readonly pictures = input.required<readonly Picture[]>();
}
