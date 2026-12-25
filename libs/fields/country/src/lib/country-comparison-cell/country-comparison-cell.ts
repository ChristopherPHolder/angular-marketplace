import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { CountryPipe, readCountryCode } from '@marketplace/fields/shared';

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
