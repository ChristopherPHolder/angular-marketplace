import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { readCountryCode } from '../country';
import { CountryPipe } from '../country-pipe';

/** Country next to other listings. */
@Component({
  selector: 'field-country-comparison-cell',
  imports: [CountryPipe],
  template: ` {{ value() | country }} `,
})
export class CountryComparisonCell {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readCountryCode,
  });
}
