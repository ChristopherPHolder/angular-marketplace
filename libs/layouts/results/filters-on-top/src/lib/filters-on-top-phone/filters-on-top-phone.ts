import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input, linkedSignal } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readFiltersOnTopOptions } from '../filters-on-top-options';

/** Filters are a strip to swipe through. A switch swaps the list for the map. */
@Component({
  selector: 'layout-results-filters-on-top-phone',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './filters-on-top-phone.html',
  styleUrl: './filters-on-top-phone.scss',
  host: { '[class.sticky]': 'settings().stickyFilters' },
})
export class FiltersOnTopPhone {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readFiltersOnTopOptions(this.options()),
  );
  protected readonly view = linkedSignal(() => this.settings().startWith);
}
