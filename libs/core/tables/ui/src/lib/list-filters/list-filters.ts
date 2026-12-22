import { Component, computed, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { FilterChoices, ListFilter } from '@marketplace/core/tables/util';
import { Button } from '@marketplace/design-system/button';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { Select } from '@marketplace/design-system/select';
import { FilterDraft } from '@marketplace/interactions/applying-filters';
import { RangeFilter } from '../range-filter/range-filter';

/**
 * Narrows a list down. What can be asked for is data, and when it applies is up
 * to the market:
 * `<core-list-filters [fields]="fields" [filters]="address.filters()" (filtersChange)="address.show($event)" />`.
 */
@Component({
  selector: 'core-list-filters',
  imports: [
    Button,
    FilterDraft,
    RangeFilter,
    SegmentedControl,
    SegmentedOption,
    Select,
    TextPipe,
  ],
  templateUrl: './list-filters.html',
  styleUrl: './list-filters.scss',
})
export class ListFilters {
  /** In English. They go through the market's texts. */
  readonly fields = input.required<readonly ListFilter[]>();
  readonly filters = input.required<FilterChoices>();
  readonly filtersChange = output<FilterChoices>();

  protected readonly shown = computed(() =>
    this.fields().map((field) => ({
      ...field,
      look: !field.options ? 'range' : field.isMain ? 'buttons' : 'dropdown',
    })),
  );

  protected choice(name: string, value: string): FilterChoices {
    return { [name]: value };
  }
}
