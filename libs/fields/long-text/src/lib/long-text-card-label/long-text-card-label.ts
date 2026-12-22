import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { ExcerptPipe } from '../excerpt-pipe';
import { readLongText } from '../long-text';

/** Long text on a card, where there is room for a few letters. */
@Component({
  selector: 'field-long-text-card-label',
  imports: [ExcerptPipe],
  template: ` {{ value() | excerpt: 60 }} `,
})
export class LongTextCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readLongText,
  });
}
