import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Chip, ChipGroup } from '@marketplace/design-system/chip';
import { readTags } from '../tags';

/** Tags on the page of a listing. */
@Component({
  selector: 'field-tags-display',
  imports: [Chip, ChipGroup, TextPipe],
  template: `
    @if (value(); as tags) {
      <ds-chip-group [label]="attribute().label | text">
        @for (tag of tags; track tag) {
          <ds-chip>{{ tag | text }}</ds-chip>
        }
      </ds-chip-group>
    }
  `,
})
export class TagsDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[] | undefined, unknown>(undefined, {
    transform: readTags,
  });
}
