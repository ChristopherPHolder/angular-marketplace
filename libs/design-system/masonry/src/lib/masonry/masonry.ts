import { Component, input, signal } from '@angular/core';

/**
 * Packs things of different heights closely, like bricks. The order stays the
 * same for keyboards and screen readers. Put `ds-masonry-item` inside.
 */
@Component({
  selector: 'ds-masonry',
  template: `
    <div
      class="wall"
      [class.packed]="packed()"
      [attr.role]="label() ? 'list' : null"
      [attr.aria-label]="label()"
    >
      <ng-content />
    </div>
  `,
  styleUrl: './masonry.scss',
  host: { '[style.--column]': 'columnWidth()' },
})
export class Masonry {
  /** The narrowest a column gets, such as `16rem`. There are as many as fit. */
  readonly columnWidth = input('16rem');
  /** Makes it a list for screen readers, with this name. */
  readonly label = input<string>();

  /** An ordinary grid until the items know how high they are. */
  readonly packed = signal(false);
}
