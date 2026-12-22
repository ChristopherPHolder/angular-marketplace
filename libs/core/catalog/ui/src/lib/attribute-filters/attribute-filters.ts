import { Component, computed, input, model } from '@angular/core';
import {
  FilterDefinition,
  FilterValue,
  FilterValues,
  RangeFilter,
  filtersOf,
  isFilterSet,
} from '@marketplace/core/catalog/util';
import { ListingType } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Field } from '../field/field';

/** A filter for every attribute that can have one: `[(values)]="filters"`. */
@Component({
  selector: 'core-attribute-filters',
  imports: [Field, TextPipe],
  templateUrl: './attribute-filters.html',
  styleUrl: './attribute-filters.scss',
})
export class AttributeFilters {
  readonly type = input.required<ListingType>();
  /** Only what is set, so an empty object means no filters. */
  readonly values = model<FilterValues>({});

  protected readonly filters = computed(() => {
    const values = this.values();
    return filtersOf(this.type()).map((definition) => {
      const value = values[definition.name];
      return {
        ...definition,
        value,
        isSet: isFilterSet(value),
        range: (value ?? {}) as RangeFilter,
        chosen: Array.isArray(value) ? (value as readonly string[]) : [],
      };
    });
  });

  protected change({ name }: FilterDefinition, value: unknown): void {
    const filter = value as FilterValue | undefined;
    this.values.update((values) => {
      const { [name]: _before, ...others } = values;
      return filter !== undefined && isFilterSet(filter)
        ? { ...others, [name]: filter }
        : others;
    });
  }

  protected limit(
    filter: FilterDefinition & { range: RangeFilter },
    end: keyof RangeFilter,
    event: Event,
  ): void {
    const { valueAsNumber } = event.target as HTMLInputElement;
    const limit = Number.isNaN(valueAsNumber) ? undefined : valueAsNumber;
    this.change(filter, { ...filter.range, [end]: limit });
  }

  protected toggle(
    filter: FilterDefinition & { chosen: readonly string[] },
    option: string,
  ): void {
    const { chosen } = filter;
    this.change(
      filter,
      chosen.includes(option)
        ? chosen.filter((one) => one !== option)
        : [...chosen, option],
    );
  }
}
