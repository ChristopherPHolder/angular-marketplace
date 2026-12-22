import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { readCountryCode } from '../country';
import { CountryPipe } from '../country-pipe';
import { FlagPipe } from '../flag-pipe';

/** Country on a card, where there is room for a few letters. */
@Component({
  selector: 'field-country-card-label',
  imports: [CountryPipe, FlagPipe],
  template: `
    @if (value(); as code) {
      <span
        role="img"
        [attr.aria-label]="code | country"
        [title]="code | country"
        >{{ code | flag }}</span
      >
      <span aria-hidden="true">{{ code }}</span>
    }
  `,
  styles: `
    :host {
      display: inline-flex;
      gap: var(--space);
    }
  `,
})
export class CountryCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readCountryCode,
  });
}
