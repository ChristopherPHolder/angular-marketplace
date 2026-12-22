import { Component, input } from '@angular/core';
import { BannersAction, BannersHeading } from '@marketplace/blocks/banners/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Picture } from '@marketplace/core/media/util';
import { ImageBannerOptions } from '../image-banner-options';

/** A picture in an arch, inside a thin frame, with the words around it. */
@Component({
  selector: 'blocks-image-banner-framed',
  imports: [BannersAction, BannersHeading, MediaImage],
  template: `<div class="banner">
    <blocks-banners-heading
      [heading]="options().title"
      [text]="options().text"
      centred
    />
    <div class="arch">
      @if (pictures()[0]; as picture) {
        <core-media-image
          ratio="auto"
          [picture]="picture"
          [sizes]="{ phone: '100vw', desktop: '30rem' }"
        />
      }
    </div>
    <blocks-banners-action
      variant="secondary"
      [label]="options().label"
      [link]="options().link"
    />
  </div>`,
  styles: `
    .banner {
      position: relative;
      display: grid;
      justify-items: center;
      gap: calc(var(--space) * 6);
      padding: calc(var(--space) * 12) calc(var(--space) * 6);
      background: color-mix(
        in srgb,
        var(--color-primary) 7%,
        var(--color-surface)
      );
      color: var(--color-text);
      --heading-size: clamp(1.75rem, 1rem + 3cqi, 3rem);
    }
    .banner::after {
      position: absolute;
      inset: calc(var(--space) * 3);
      border: 1px solid color-mix(in srgb, var(--color-text) 45%, transparent);
      pointer-events: none;
      content: '';
    }
    .arch {
      inline-size: min(100%, 26rem);
      aspect-ratio: 5 / 6;
      overflow: hidden;
      border-radius: 50cqi 50cqi 0 0;
      background: var(--color-border);
    }
    core-media-image {
      block-size: 100%;
    }
    @container (width >= 40rem) {
      .banner {
        padding-block: calc(var(--space) * 16);
      }
    }
  `,
})
export class ImageBannerFramed {
  readonly options = input.required<ImageBannerOptions>();
  readonly pictures = input.required<readonly Picture[]>();
}
