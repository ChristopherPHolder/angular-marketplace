import { booleanAttribute, Component, input } from '@angular/core';

/** Chips that belong together, on several lines or on one that scrolls. */
@Component({
  selector: 'ds-chip-group',
  template: `<ng-content />`,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 2);
    }

    /* The padding leaves room for the focus ring, which scrolling cuts off. */
    :host(.scrolling) {
      --ds-chip-shrink: 0;

      flex-wrap: nowrap;
      overflow-x: auto;
      margin: -4px;
      padding: 4px;
      scrollbar-width: none;
    }
  `,
  host: {
    role: 'group',
    '[attr.aria-label]': 'label()',
    '[class.scrolling]': 'scrolling()',
  },
})
export class ChipGroup {
  readonly label = input.required<string>();
  readonly scrolling = input(false, { transform: booleanAttribute });
}
