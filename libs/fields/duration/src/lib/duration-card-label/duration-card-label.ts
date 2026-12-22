import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Icon } from '@marketplace/design-system/icon';
import { readDuration } from '../duration';
import { DurationPipe } from '../duration-pipe';

/** Duration on a card, where there is room for a few letters. */
@Component({
  selector: 'field-duration-card-label',
  imports: [DurationPipe, Icon],
  template: `
    @if (value(); as length) {
      <ds-icon name="clock" /> {{ length | duration: attribute().unit }}
    }
  `,
})
export class DurationCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<number | undefined, unknown>(undefined, {
    transform: readDuration,
  });
}
