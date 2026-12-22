import { Component, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
} from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { Input } from '@marketplace/design-system/input';
import { toggleItem } from '@marketplace/toolkit/collections';

/** Person beside the search results. */
@Component({
  selector: 'field-person-filter',
  imports: [Checkbox, Input, TextPipe],
  template: `
    @for (option of attribute().options; track option) {
      <ds-checkbox
        [checked]="value().includes(option)"
        (checkedChange)="toggle(option)"
        >{{ option | text }}</ds-checkbox
      >
    } @empty {
      <input
        dsInput
        #name
        type="search"
        enterkeyhint="search"
        autocomplete="off"
        [attr.aria-label]="attribute().label | text"
        [placeholder]="'First and last name' | text"
        value="{{ value()[0] }}"
        (change)="search(name.value())"
      />
    }
  `,
  styles: `
    :host {
      display: grid;
      gap: var(--space);
    }
  `,
})
export class PersonFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[], unknown>([], {
    transform: readChosen,
  });
  readonly valueChange = output<FilterValue | undefined>();

  protected toggle(option: string): void {
    const chosen = toggleItem(this.value(), option);
    this.valueChange.emit(chosen.length ? chosen : undefined);
  }

  protected search(name: string): void {
    this.valueChange.emit(name.trim() ? [name.trim()] : undefined);
  }
}

/** Filters come from an address, where anybody can write anything. */
function readChosen(value: unknown): readonly string[] {
  return Array.isArray(value)
    ? value.filter((one) => typeof one === 'string')
    : [];
}
