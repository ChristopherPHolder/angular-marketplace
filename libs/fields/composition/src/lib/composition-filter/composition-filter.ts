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
  selector: 'field-composition-filter',
  imports: [Checkbox, TextPipe],
  template: `
    @for (one of attribute().options; track one) {
      <ds-checkbox
        [checked]="value().includes(one)"
        (checkedChange)="toggle(one)"
        >{{ one | text }}</ds-checkbox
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
export class CompositionFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[], unknown>([], {
    transform: readChosen,
  });
  readonly valueChange = output<FilterValue | undefined>();

  protected toggle(one: string): void {
    const chosen = toggleItem(this.value(), one);
    this.valueChange.emit(chosen.length ? chosen : undefined);
  }
}

/** Filters come from an address, where anybody can write anything. */
function readChosen(value: unknown): readonly string[] {
  return Array.isArray(value)
    ? value.filter((one) => typeof one === 'string')
    : [];
}
