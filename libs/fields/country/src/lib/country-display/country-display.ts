import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { readCountryCode } from '../country';
import { CountryPipe } from '../country-pipe';
import { FlagPipe } from '../flag-pipe';

/** Country on the page of a listing. */
@Component({
  selector: 'field-country-display',
  imports: [CountryPipe, FlagPipe],
  template: `
    <span aria-hidden="true">{{ value() | flag }}</span> {{ value() | country }}
  `,
})
export class CountryDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readCountryCode,
  });
}
