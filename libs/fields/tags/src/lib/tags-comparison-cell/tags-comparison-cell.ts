import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readTags } from '../tags';

/** Tags next to other listings. */
@Component({
  selector: 'field-tags-comparison-cell',
  imports: [TextPipe],
  template: `
    @for (tag of value(); track tag) {
      <div>{{ tag | text }}</div>
    }
  `,
})
export class TagsComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[] | undefined, unknown>(undefined, {
    transform: readTags,
  });
}
