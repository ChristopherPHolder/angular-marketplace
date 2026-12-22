import { Component, input } from '@angular/core';

/**
 * One row. Pictures or icons go in the slot `start`, prices or buttons in `end`,
 * and a second, quieter line in `detail`.
 */
@Component({
  selector: 'ds-list-item',
  templateUrl: './list-item.html',
  styleUrl: './list-item.scss',
  host: {
    role: 'listitem',
    '[class.selected]': 'selected()',
    '[attr.aria-current]': 'selected() || null',
  },
})
export class ListItem {
  /** The one being shown elsewhere, such as the open conversation. */
  readonly selected = input(false);
}
