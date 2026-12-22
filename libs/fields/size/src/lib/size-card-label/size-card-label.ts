import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readSize } from '../size';
import { SizePipe } from '../size-pipe';

/** Size on a card, where there is room for a few letters. */
@Component({
  selector: 'field-size-card-label',
  imports: [SizePipe, TextPipe],
  template: `
    @if (value(); as size) {
      {{ 'Size {size}' | text: { size: (size | size: attribute().unit) } }}
    }
  `,
})
export class SizeCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readSize,
  });
}
