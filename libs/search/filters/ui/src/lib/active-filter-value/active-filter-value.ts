import { Component, computed, inject, input } from '@angular/core';
import { Field } from '@marketplace/core/catalog/ui';
import { RangeFilter } from '@marketplace/core/catalog/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { ActiveFilter } from '@marketplace/search/filters/util';

/** What somebody asked for, in words. */
@Component({
  selector: 'search-active-filter-value',
  imports: [Field, TextPipe],
  templateUrl: './active-filter-value.html',
})
export class ActiveFilterValue {
  readonly filter = input.required<ActiveFilter>();

  private readonly market = inject(MarketStore);
  private readonly texts = inject(Texts);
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

  protected amount(value: number): string {
    return this.texts.amount(
      value,
      this.filter().name === 'price' ? 'money' : '',
    );
  }
}
