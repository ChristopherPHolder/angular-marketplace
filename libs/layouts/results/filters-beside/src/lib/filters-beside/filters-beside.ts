import { NgTemplateOutlet } from '@angular/common';
import { Component, input, linkedSignal } from '@angular/core';
import { LayoutSlots, Only } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PhoneSheet } from '@marketplace/design-system/bottom-sheet';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { DEFAULTS, readOptions } from '../filters-beside-options';

/** Two of these on one page, such as in the studio, need ids of their own. */
let count = 0;

/**
 * Filters stay in view beside the results and fold away with a button. On a phone
 * the list has the screen to itself, and filters and map come up as sheets.
 */
@Component({
  selector: 'layout-results-filters-beside',
  imports: [Button, Icon, NgTemplateOutlet, Only, PhoneSheet, TextPipe],
  templateUrl: './filters-beside.html',
  styleUrl: './filters-beside.scss',
  host: {
    '[attr.data-side]': 'options().side',
    '[class.folded]': '!filtersOpen()',
  },
})
export class FiltersBeside {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(DEFAULTS, { transform: readOptions });

  protected readonly filtersId = `layout-filters-${count++}`;
  protected readonly mapId = `layout-map-${count++}`;
  protected readonly filtersOpen = linkedSignal(
    () => this.options().filtersOpen,
  );
}
