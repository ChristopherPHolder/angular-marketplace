import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { readNumber } from '../number';
import { NumberWithUnitPipe } from '../number-with-unit-pipe';

/** A bare number says little on a card, so its name goes along. */
@Component({
  selector: 'field-number-card-label',
  imports: [NumberWithUnitPipe, TextPipe],
  template: `
    @if (value() !== undefined && !attribute().unit) {
      <!-- The card reads the name out already. -->
      <span aria-hidden="true">{{ attribute().label | text }}</span>
    }
    {{ value() | numberWithUnit: attribute().unit }}
  `,
})
export class NumberCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<number | undefined, unknown>(undefined, {
    transform: readNumber,
  });
}
