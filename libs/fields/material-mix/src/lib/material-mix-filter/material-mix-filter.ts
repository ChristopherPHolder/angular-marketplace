import { Component, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
} from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { toggleItem } from '@marketplace/toolkit/collections';

/** Beside the search results: what it should have in it. */
@Component({
  selector: 'field-material-mix-filter',
  imports: [Checkbox, TextPipe],
  template: `
    @for (material of attribute().options; track material) {
      <ds-checkbox
        [checked]="value().includes(material)"
        (checkedChange)="toggle(material)"
        >{{ material | text }}</ds-checkbox
      >
    }
  `,
  styles: `
    :host {
      display: grid;
      justify-items: start;
      gap: var(--space);
    }
  `,
})
export class MaterialMixFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[], unknown>([], {
    transform: readChosen,
  });
  readonly valueChange = output<FilterValue | undefined>();

  protected toggle(material: string): void {
    const chosen = toggleItem(this.value(), material);
    this.valueChange.emit(chosen.length ? chosen : undefined);
  }
}

/** Filters come from an address, where anybody can write anything. */
function readChosen(value: unknown): readonly string[] {
  return Array.isArray(value)
    ? value.filter((one) => typeof one === 'string')
    : [];
}
