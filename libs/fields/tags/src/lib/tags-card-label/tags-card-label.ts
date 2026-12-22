import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { FewPipe } from '../few-pipe';
import { readTags } from '../tags';

/** Tags on a card, where there is room for a few letters. */
@Component({
  selector: 'field-tags-card-label',
  imports: [FewPipe],
  template: ` {{ value() | few }} `,
})
export class TagsCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[] | undefined, unknown>(undefined, {
    transform: readTags,
  });
}
