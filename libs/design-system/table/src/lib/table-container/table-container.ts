import { Component, input } from '@angular/core';

/** Room for a table that may be wider than the page, which people scroll to the side. */
@Component({
  selector: 'ds-table-container',
  template: '<ng-content />',
  styleUrl: './table-container.scss',
  host: {
    role: 'region',
    // Scrolling has to be possible without a mouse.
    tabindex: '0',
    '[attr.aria-label]': 'label()',
    '[style.max-height]': 'maxHeight()',
  },
})
export class TableContainer {
  readonly label = input.required<string>();
  /** Any CSS length. The rows scroll below a sticky header from there. */
  readonly maxHeight = input<string>();
}
