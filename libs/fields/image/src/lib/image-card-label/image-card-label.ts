import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { ImageValue, readImage } from '../image';

/** On a card, which has its own photo already: only a hint that there is more to see. */
@Component({
  selector: 'field-image-card-label',
  imports: [Icon, TextPipe],
  template: `
    @if (value()) {
      <ds-icon name="image" /> {{ attribute().label | text }}
    }
  `,
})
export class ImageCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<ImageValue | undefined, unknown>(undefined, {
    transform: readImage,
  });
}
