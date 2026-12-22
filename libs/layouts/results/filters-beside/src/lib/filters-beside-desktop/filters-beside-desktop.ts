import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, input, linkedSignal } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';
import { readFiltersBesideOptions } from '../filters-beside-options';

/** Filters stay in view beside the results and scroll by themselves. One button folds them away. */
@Component({
  selector: 'layout-results-filters-beside-desktop',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './filters-beside-desktop.html',
  styleUrl: './filters-beside-desktop.scss',
  host: { '[attr.data-side]': 'settings().side' },
})
export class FiltersBesideDesktop {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly settings = computed(() =>
    readFiltersBesideOptions(this.options()),
  );
  protected readonly filtersOpen = linkedSignal(
    () => this.settings().filtersOpen,
  );
}
