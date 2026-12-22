import { Component, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
} from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Input } from '@marketplace/design-system/input';
import { readSerialNumber } from '../serial-number';

/** Serial number beside the search results. */
@Component({
  selector: 'field-serial-number-filter',
  imports: [Input, TextPipe],
  template: `
    <input
      dsInput
      #code
      type="search"
      inputmode="text"
      enterkeyhint="search"
      autocomplete="off"
      autocapitalize="characters"
      spellcheck="false"
      [attr.aria-label]="attribute().label | text"
      [placeholder]="'The whole number' | text"
      value="{{ value()[0] }}"
      (change)="search(code.value())"
    />
  `,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class SerialNumberFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[], unknown>([], {
    transform: readChosen,
  });
  readonly valueChange = output<FilterValue | undefined>();

  protected search(typed: string): void {
    const code = readSerialNumber(typed);
    this.valueChange.emit(code ? [code] : undefined);
  }
}

/** Filters come from an address, where anybody can write anything. */
function readChosen(value: unknown): readonly string[] {
  return Array.isArray(value)
    ? value.filter((one) => typeof one === 'string')
    : [];
}
