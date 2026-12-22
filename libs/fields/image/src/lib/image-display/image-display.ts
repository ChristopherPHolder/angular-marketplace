import { Component, computed, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Image } from '@marketplace/design-system/image';
import { ImageValue, ratioOf, readImage } from '../image';

/** Image on the page of a listing. */
@Component({
  selector: 'field-image-display',
  imports: [Image, TextPipe],
  template: `
    @if (value(); as image) {
      @if (image.url) {
        <ds-image
          [src]="image.url"
          [alt]="image.alt | text"
          [ratio]="ratio()"
          [style.max-inline-size.px]="image.width"
        />
      }
    }
  `,
  styles: `
    ds-image {
      display: block;
    }
  `,
})
export class ImageDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<ImageValue | undefined, unknown>(undefined, {
    transform: readImage,
  });

  protected readonly ratio = computed(() => {
    const image = this.value();
    return image && ratioOf(image);
  });
}
