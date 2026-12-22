import { Component, computed, inject, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
  RangeFilter,
} from '@marketplace/core/catalog/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Input } from '@marketplace/design-system/input';

/** People have a budget: what starts below it is worth a look. */
@Component({
  selector: 'field-price-range-filter',
  imports: [Input, TextPipe],
  template: `
    <label>
      {{ 'At most' | text }}
      <input
        dsInput
        #most
        type="number"
        step="any"
        min="0"
        inputmode="decimal"
        value="{{ value().max }}"
        (change)="limit(most.value())"
      />
    </label>
    <span>{{ currency() }}</span>
  `,
  styles: `
    :host {
      display: flex;
      align-items: end;
      gap: calc(var(--space) * 2);
    }
    label {
      flex: 1;
      color: var(--color-text-muted);
      font-size: 0.875em;
    }
    span {
      padding-block-end: calc(var(--space) * 3);
    }
  `,
})
export class PriceRangeFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<RangeFilter, unknown>({}, { transform: readRange });
  readonly valueChange = output<FilterValue | undefined>();

  private readonly market = inject(MarketStore);

  protected readonly currency = computed(
    () => this.attribute().unit ?? this.market.configuration().currency,
  );

  protected limit(text: string): void {
    this.valueChange.emit(text ? { max: Number(text) } : undefined);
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
