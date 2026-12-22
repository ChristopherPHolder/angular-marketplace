import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Image } from '@marketplace/design-system/image';
import { ImageValue, readImage } from '../image';

/** Image next to other listings. */
@Component({
  selector: 'field-image-comparison-cell',
  imports: [Image, TextPipe],
  template: `
    @if (value(); as image) {
      @if (image.url) {
        <ds-image ratio="4 / 3" [src]="image.url" [alt]="image.alt | text" />
      }
    }
  `,
  styles: `
    ds-image {
      display: block;
      max-inline-size: 160px;
    }
  `,
})
export class ImageComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<ImageValue | undefined, unknown>(undefined, {
    transform: readImage,
  });
}
