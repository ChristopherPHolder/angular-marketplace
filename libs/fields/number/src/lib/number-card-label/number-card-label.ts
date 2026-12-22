import { Component, computed, input } from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { formatOf, readNumber } from '../number';
import { WrittenNumberPipe } from '../written-number-pipe';

/** A bare number says little on a card, so its name goes along. */
@Component({
  selector: 'field-number-card-label',
  imports: [TextPipe, WrittenNumberPipe],
  template: `
    @if (value() | writtenNumber: attribute(); as number) {
      @if (format() === 'plain' && !attribute().unit) {
        <!-- The card reads the name out already. -->
        <span aria-hidden="true">{{ attribute().label | text }}</span>
      }
      @if (format() === 'count') {
        {{ value() | writtenNumber: attribute() : 'bare' }}
        @if (value()) {
          &nbsp;×
        }
      } @else {
        {{ number }}
      }
    }
  `,
})
export class NumberCardLabel {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<number | undefined, unknown>(undefined, {
    transform: readNumber,
  });

  protected readonly format = computed(() =>
    formatOf(this.attribute().settings),
  );
}
