import { NgTemplateOutlet } from '@angular/common';
import { Component, input, linkedSignal } from '@angular/core';
import { LayoutSlots, Only } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { FILTERS_ON_TOP_OPTIONS } from '../filters-on-top-options';

/**
 * One row of filters across the whole width leaves every column to the results. On
 * a phone it is a strip to swipe through. A button opens the map above the list.
 */
@Component({
  selector: 'layout-results-filters-on-top',
  imports: [Button, Icon, NgTemplateOutlet, Only, TextPipe],
  templateUrl: './filters-on-top.html',
  styleUrl: './filters-on-top.scss',
  host: { '[class.sticky]': 'options().stickyFilters' },
})
export class FiltersOnTop {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(FILTERS_ON_TOP_OPTIONS.standard, {
    transform: FILTERS_ON_TOP_OPTIONS.read,
  });

  protected readonly mapOpen = linkedSignal(
    () => this.options().startWith === 'map',
  );
}
