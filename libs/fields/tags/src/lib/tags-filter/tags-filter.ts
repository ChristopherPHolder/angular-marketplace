import { Component, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
} from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { TagInput } from '@marketplace/design-system/tag-input';

/** Beside the search results. The market suggests tags, and people can type others. */
@Component({
  selector: 'field-tags-filter',
  imports: [TagInput, TextPipe],
  template: `
    <ds-tag-input
      [label]="attribute().label | text"
      [removeLabel]="'Remove' | text"
      [placeholder]="'Add a tag' | text"
      [suggestions]="attribute().options ?? []"
      [value]="value()"
      (valueChange)="valueChange.emit($event.length ? $event : undefined)"
    />
  `,
})
export class TagsFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[], unknown>([], {
    transform: readChosen,
  });
  readonly valueChange = output<FilterValue | undefined>();
}

/** Filters come from an address, where anybody can write anything. */
function readChosen(value: unknown): readonly string[] {
  return Array.isArray(value)
    ? value.filter((one) => typeof one === 'string')
    : [];
}
