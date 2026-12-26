import { Component, computed, inject, input, output } from '@angular/core';
import {
  AttributeDefinition,
  FilterValue,
  RangeFilter,
} from '@marketplace/core/catalog/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Input } from '@marketplace/design-system/input';
import { Between, readRange } from '@marketplace/fields/shared';
import { readPriceOptions } from '../price';

/** Beside the search results. Listings are compared by their lowest amount, in one currency. */
@Component({
  selector: 'field-price-filter',
  imports: [Between, Input, TextPipe],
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

  protected spend(most: string): void {
    this.valueChange.emit(most ? { max: Number(most) } : undefined);
  }

  /** The one of the attribute, or else of the market. */
  protected readonly currency = computed(
    () => this.attribute().unit ?? this.market.configuration().currency,
  );
}
