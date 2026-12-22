import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Person, readPerson } from '../person';

/** Person on a card, where there is room for a few letters. */
@Component({
  selector: 'field-person-card-label',
  template: ` {{ value()?.name }} `,
})
export class PersonCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<Person | undefined, unknown>(undefined, {
    transform: readPerson,
  });
}
