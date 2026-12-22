import { Component, input } from '@angular/core';
import { BlockHeading } from '@marketplace/blocks/parts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Picture } from '@marketplace/core/media/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { ImageBannerOptions } from '../image-banner-options';

/** The picture from side to side, with large words at its foot. */
@Component({
  selector: 'blocks-image-banner-full-width',
  imports: [BlockHeading, Button, MarketLink, MediaImage, TextPipe],
  template: `<div class="banner">
    @if (pictures()[0]; as picture) {
      <core-media-image
        ratio="auto"
        [picture]="picture"
        [sizes]="{ phone: '100vw', desktop: '100vw' }"
      />
    }
    <div class="words">
      <blocks-block-heading
        [heading]="options().title"
        [text]="options().text"
      />
      @if (options().label && options().link) {
        <a dsButton variant="secondary" [coreMarketLink]="options().link">{{
          options().label | text
        }}</a>
      }
    </div>
  </div>`,
  styles: `
    .banner {
      position: relative;
      display: grid;
      align-items: end;
      min-block-size: max(var(--hero-height, 0px), clamp(22rem, 56cqi, 36rem));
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
      padding: 0 clamp(calc(var(--space) * 5), 6cqi, calc(var(--space) * 16))
        clamp(calc(var(--space) * 6), 5cqi, calc(var(--space) * 12));
      padding-block-start: calc(var(--space) * 24);
      background: linear-gradient(
        transparent,
        color-mix(in srgb, var(--color-text) 78%, transparent)
          calc(calc(var(--space) * 24) - var(--space))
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
