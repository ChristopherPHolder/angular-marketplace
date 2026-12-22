import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { readCountryCode } from '../country';
import { CountryPipe } from '../country-pipe';

/** Country in a table, one line high. */
@Component({
  selector: 'field-country-table-cell',
  imports: [CountryPipe],
  template: ` {{ value() | country }} `,
})
export class CountryTableCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readCountryCode,
  });
}
