import { Component, input } from '@angular/core';
import { Image } from '@marketplace/design-system/image';
import { MediaAsset } from '@marketplace/entities/media-asset/model';

/** The picture itself, as large as there is room. */
@Component({
  selector: 'marketing-brand-guidelines-page-media',
  imports: [Image],
  template: `@if (mediaAsset().picture; as picture) {
    <ds-image
      ratio="16 / 9"
      [priority]="true"
      [src]="picture.src"
      [alt]="picture.alt"
    />
  }`,
  styles: `
    ds-image {
      display: block;
      overflow: clip;
      border-radius: var(--radius);
    }
  `,
})
export class BrandGuidelinesPageMedia {
  readonly mediaAsset = input.required<MediaAsset>();
}
