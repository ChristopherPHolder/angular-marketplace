import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import { LayoutSlots } from '@marketplace/core/layout/util';

import { TextPipe } from '@marketplace/core/localization/ui';

/** Two of these on one page, such as in the studio, need ids of their own. */
let count = 0;

/** The list has the screen to itself. Filters and map come up as sheets from a bar at the bottom. */
@Component({
  selector: 'layout-results-filters-beside-phone',
  imports: [NgTemplateOutlet, TextPipe],
  templateUrl: './filters-beside-phone.html',
  styleUrl: './filters-beside-phone.scss',
})
export class FiltersBesidePhone {
  readonly slots = input.required<LayoutSlots>();
  readonly options = input<Options>({});

  protected readonly filtersId = `layout-filters-${count}`;
  protected readonly mapId = `layout-map-${count++}`;
}
