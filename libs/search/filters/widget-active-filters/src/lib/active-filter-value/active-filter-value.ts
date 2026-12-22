import { Component, computed, inject, input } from '@angular/core';
import { Field } from '@marketplace/core/catalog/ui';
import { FilterValue, RangeFilter } from '@marketplace/core/catalog/util';
import {
  AttributeDefinition,
  MarketStore,
} from '@marketplace/core/configuration/util';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

/** One thing the results are narrowed down by. */
export interface ActiveFilter {
  readonly name: string;
  readonly label: string;
  readonly value: FilterValue;
  /** What the catalog says about it. Prices and the like are no attributes. */
  readonly attribute?: AttributeDefinition;
}

/** What somebody asked for, in words. */
@Component({
  selector: 'search-active-filter-value',
  imports: [Field, NumberPipe, TextPipe],
  templateUrl: './active-filter-value.html',
})
export class ActiveFilterValue {
  readonly filter = input.required<ActiveFilter>();

  private readonly market = inject(MarketStore);
  protected readonly catalog = computed(
    () => this.market.configuration().catalog,
  );
  protected readonly isYes = computed(() => this.filter().value === true);
  protected readonly words = computed(() => {
    const { value } = this.filter();
    return Array.isArray(value) ? (value as readonly string[]) : [];
  });
  protected readonly range = computed(() => {
    const { value } = this.filter();
    return typeof value === 'object' && !Array.isArray(value)
      ? (value as RangeFilter)
      : undefined;
  });
}
