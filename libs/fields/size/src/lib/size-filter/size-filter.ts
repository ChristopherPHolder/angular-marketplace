import { Component, computed, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
} from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Chip, ChipGroup } from '@marketplace/design-system/chip';
import { toggleItem } from '@marketplace/toolkit/collections';
import { SIZE_CHARTS, sortSizes } from '../size';

/** Size beside the search results. */
@Component({
  selector: 'field-size-filter',
  imports: [Chip, ChipGroup, TextPipe],
  template: `
    <ds-chip-group [label]="attribute().label | text">
      @for (size of sizes(); track size) {
        <ds-chip
          selectable
          [selected]="value().includes(size)"
          (selectedChange)="toggle(size)"
          >{{ size }}</ds-chip
        >
      }
    </ds-chip-group>
  `,
})
export class SizeFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[], unknown>([], {
    transform: readChosen,
  });
  readonly valueChange = output<FilterValue | undefined>();

  protected readonly sizes = computed(() =>
    sortSizes(this.attribute().options ?? SIZE_CHARTS[0].sizes),
  );

  protected toggle(size: string): void {
    const chosen = toggleItem(this.value(), size);
    this.valueChange.emit(chosen.length ? sortSizes(chosen) : undefined);
  }
}

/** Filters come from an address, where anybody can write anything. */
function readChosen(value: unknown): readonly string[] {
  return Array.isArray(value)
    ? value.filter((one) => typeof one === 'string')
    : [];
}
