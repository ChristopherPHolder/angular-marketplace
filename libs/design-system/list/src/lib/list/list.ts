import { Component, input } from '@angular/core';

/** Rows of the same kind of thing. Put `ds-list-item` inside. */
@Component({
  selector: 'ds-list',
  template: `<ng-content />`,
  styleUrl: './list.scss',
  host: {
    role: 'list',
    '[attr.aria-label]': 'label()',
    '[class.divided]': 'divided()',
    '[class.compact]': 'compact()',
  },
})
export class List {
  /** What the list holds, for screen readers. Not needed right below a heading. */
  readonly label = input<string>();
  readonly divided = input(true);
  readonly compact = input(false);
}
