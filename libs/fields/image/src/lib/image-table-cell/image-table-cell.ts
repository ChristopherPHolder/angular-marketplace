import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Image } from '@marketplace/design-system/image';
import { ImageValue, readImage } from '../image';

/** Image in a table, one line high. */
@Component({
  selector: 'field-image-table-cell',
  imports: [Image, TextPipe],
  template: `
    @if (value(); as image) {
      @if (image.url) {
        <ds-image ratio="1" [src]="image.url" [alt]="image.alt | text" />
      }
    }
  `,
  styles: `
    ds-image {
      display: block;
      inline-size: 40px;
    }
  `,
})
export class ImageTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<ImageValue | undefined, unknown>(undefined, {
    transform: readImage,
  });
}
