import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { readDuration } from '../duration';
import { DurationPipe } from '../duration-pipe';

/** Duration on the page of a listing. */
@Component({
  selector: 'field-duration-display',
  imports: [DurationPipe],
  template: ` {{ value() | duration: attribute().unit : 'long' }} `,
})
export class DurationDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<number | undefined, unknown>(undefined, {
    transform: readDuration,
  });
}
