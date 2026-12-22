import { Component, input } from '@angular/core';
import { BlockHeading } from '@marketplace/blocks/parts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Picture } from '@marketplace/core/media/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { ImageBannerOptions } from '../image-banner-options';

/** A card that lies half over the edge of the picture. */
@Component({
  selector: 'blocks-image-banner-overlay',
  imports: [BlockHeading, Button, MarketLink, MediaImage, TextPipe],
  template: `<div class="banner">
    <div class="picture">
      @if (pictures()[0]; as picture) {
        <core-media-image
          ratio="auto"
          [picture]="picture"
          [sizes]="{ phone: '100vw', desktop: '80vw' }"
        />
      }
    </div>
    <div class="words">
      <blocks-block-heading
        [heading]="options().title"
        [text]="options().text"
      />
      @if (options().label && options().link) {
        <a dsButton [coreMarketLink]="options().link">{{
          options().label | text
        }}</a>
      }
    </div>
  </div>`,
  styleUrl: './image-banner-overlay.scss',
})
export class ImageBannerOverlay {
  readonly options = input.required<ImageBannerOptions>();
  readonly pictures = input.required<readonly Picture[]>();
}
