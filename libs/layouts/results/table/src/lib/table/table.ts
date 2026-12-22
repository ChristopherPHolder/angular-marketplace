import { NgTemplateOutlet } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { LayoutSlots, Only } from '@marketplace/core/layout/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PhoneSheet } from '@marketplace/design-system/bottom-sheet';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { UniqueIds } from '@marketplace/toolkit/ids';
import { DEFAULTS, readOptions } from '../table-options';

/**
 * For people who compare for a living: as many rows as fit, in a frame that fills
 * the window. On a phone filters and map are sheets, and the table moves sideways.
 */
@Component({
  selector: 'layout-results-table',
  imports: [Button, Icon, NgTemplateOutlet, Only, PhoneSheet, TextPipe],
  templateUrl: './table.html',
  styleUrl: './table.scss',
  host: {
    '[attr.data-density]': 'options().density',
    '[attr.data-filters]': 'options().filters',
  },
})
export class Table {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input(DEFAULTS, { transform: readOptions });

  protected readonly filtersId = inject(UniqueIds).next('layout-filters');
  protected readonly mapId = inject(UniqueIds).next('layout-map');
}
