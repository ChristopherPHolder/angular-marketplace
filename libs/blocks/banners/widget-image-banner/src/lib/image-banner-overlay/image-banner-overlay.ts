import { Component, input } from '@angular/core';
import { BannersAction, BannersHeading } from '@marketplace/blocks/banners/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { Picture } from '@marketplace/core/media/util';
import { ImageBannerOptions } from '../image-banner-options';

/** A card that lies half over the edge of the picture. */
@Component({
  selector: 'blocks-image-banner-overlay',
  imports: [BannersAction, BannersHeading, MediaImage],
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
  styleUrl: './image-banner-overlay.scss',
})
export class ImageBannerOverlay {
  readonly options = input.required<ImageBannerOptions>();
  readonly pictures = input.required<readonly Picture[]>();
}
