import { Component, computed, inject, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
  RangeFilter,
} from '@marketplace/core/catalog/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Input } from '@marketplace/design-system/input';
import { readPriceOptions } from '../price';

/** Beside the search results. Listings are compared by their lowest amount, in one currency. */
@Component({
  selector: 'field-price-filter',
  imports: [Input, TextPipe],
  templateUrl: './price-filter.html',
  styles: `
    :host {
      display: flex;
      align-items: end;
      gap: calc(var(--space) * 2);
    }
    label {
      flex: 1;
      min-inline-size: 0;
      color: var(--color-text-muted);
      font-size: 0.875em;
    }
    .unit {
      padding-block-end: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
  `,
})
export class PriceFilter {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<RangeFilter, unknown>({}, { transform: readRange });
  readonly valueChange = output<FilterValue | undefined>();

  private readonly market = inject(MarketStore);

  protected readonly options = computed(() =>
    readPriceOptions(this.attribute().settings),
  );

  protected readonly isReversed = computed(() => {
    const { min = -Infinity, max = Infinity } = this.value();
    return min > max;
  });

  protected limit(end: keyof RangeFilter, text: string): void {
    const range = { ...this.value(), [end]: text ? Number(text) : undefined };
    const isSet = range.min !== undefined || range.max !== undefined;
    this.valueChange.emit(isSet ? range : undefined);
  }
  /** The one of the attribute, or else of the market. */
  protected readonly currency = computed(
    () => this.attribute().unit ?? this.market.configuration().currency,
  );
}

/** Filters come from an address, where anybody can write anything. */
function readRange(value: unknown): RangeFilter {
  const { min, max } = Object(value) as Record<string, unknown>;
  return {
    min: typeof min === 'number' ? min : undefined,
    max: typeof max === 'number' ? max : undefined,
  };
}
