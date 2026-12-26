import { Component, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { Icon } from '@marketplace/design-system/icon';
import { ClockPipe } from '@marketplace/fields/shared';
import { readTime } from '../time';

/** Time on a card, where there is room for a few letters. */
@Component({
  selector: 'field-time-card-label',
  imports: [ClockPipe, Icon],
  template: `
    @if (value(); as time) {
      <ds-icon name="clock" /> {{ time | clock }}
    }
  `,
})
export class TimeCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<string | undefined, unknown>(undefined, {
    transform: readTime,
  });
}
