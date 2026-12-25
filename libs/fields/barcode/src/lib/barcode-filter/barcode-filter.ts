import { Component, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
} from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Input } from '@marketplace/design-system/input';
import { readChosen } from '@marketplace/fields/shared';
import { readBarcode } from '../barcode';

/** Barcode beside the search results. */
@Component({
  selector: 'field-barcode-filter',
  imports: [Input, TextPipe],
  template: `
    <input
      dsInput
      #code
      type="search"
      inputmode="numeric"
      enterkeyhint="search"
      autocomplete="off"
      autocapitalize="characters"
      spellcheck="false"
      [attr.aria-label]="attribute().label | text"
      [placeholder]="'All the digits under the stripes' | text"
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
export class BarcodeFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly string[], unknown>([], {
    transform: readChosen,
  });
  readonly valueChange = output<FilterValue | undefined>();

  protected search(typed: string): void {
    const code = readBarcode(typed);
    this.valueChange.emit(code ? [code] : undefined);
  }
}
