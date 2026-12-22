import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input, linkedSignal } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readFiltersOnTopOptions } from '../filters-on-top-options';

/** One row of filters across the whole width leaves every column to the results. */
@Component({
  selector: 'layout-results-filters-on-top-desktop',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './filters-on-top-desktop.html',
  styleUrl: './filters-on-top-desktop.scss',
  host: { '[class.sticky]': 'settings().stickyFilters' },
})
export class FiltersOnTopDesktop {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readFiltersOnTopOptions(this.options()),
  );
  protected readonly mapOpen = linkedSignal(
    () => this.settings().startWith === 'map',
  );
}
