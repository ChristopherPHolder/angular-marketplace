import { Component, computed, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
  RangeFilter,
} from '@marketplace/core/catalog/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { NumberInput } from '@marketplace/design-system/number-input';

/** Quantity beside the search results. */
@Component({
  selector: 'field-quantity-filter',
  imports: [NumberInput, TextPipe],
  template: `
    <span aria-hidden="true">{{ 'At least' | text }}</span>
    <ds-number-input
      [label]="'At least' | text"
      [decreaseLabel]="'Fewer' | text"
      [increaseLabel]="'More' | text"
      [min]="0"
      [value]="least()"
      (valueChange)="choose($event)"
    >
      <span slot="end">{{ attribute().unit | text }}</span>
    </ds-number-input>
  `,
  styles: `
    :host {
      display: flex;
      align-items: center;
      gap: calc(var(--space) * 3);
    }
  `,
})
export class QuantityFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<RangeFilter, unknown>({}, { transform: readRange });
  readonly valueChange = output<FilterValue | undefined>();

  protected readonly least = computed(() => this.value().min ?? null);

  protected choose(least: number | null): void {
    this.valueChange.emit(least ? { min: least } : undefined);
  }
}

/** Filters come from an address, where anybody can write anything. */
function readRange(value: unknown): RangeFilter {
  const { min, max } = Object(value) as Record<string, unknown>;
  return {
    min: typeof min === 'number' ? min : undefined,
    max: typeof max === 'number' ? max : undefined,
  };
}
