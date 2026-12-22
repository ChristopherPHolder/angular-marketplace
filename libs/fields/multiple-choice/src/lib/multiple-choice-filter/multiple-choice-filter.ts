import { Component, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
} from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Chip, ChipGroup } from '@marketplace/design-system/chip';
import { toggleItem } from '@marketplace/toolkit/collections';

/** Multiple choice beside the search results. */
@Component({
  selector: 'field-multiple-choice-filter',
  imports: [Chip, ChipGroup, TextPipe],
  template: `
    <ds-chip-group [label]="attribute().label | text">
      @for (option of attribute().options; track option) {
        <ds-chip
          selectable
          [selected]="value().includes(option)"
          (selectedChange)="toggle(option)"
          >{{ option | text }}</ds-chip
        >
      }
    </ds-chip-group>
  `,
})
export class MultipleChoiceFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[], unknown>([], {
    transform: readChosen,
  });
  readonly valueChange = output<FilterValue | undefined>();

  protected toggle(option: string): void {
    const chosen = toggleItem(this.value(), option);
    this.valueChange.emit(chosen.length ? chosen : undefined);
  }
}

/** Filters come from an address, where anybody can write anything. */
function readChosen(value: unknown): readonly string[] {
  return Array.isArray(value)
    ? value.filter((one) => typeof one === 'string')
    : [];
}
