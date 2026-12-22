import { Component, computed, input } from '@angular/core';
import { ICON_PATHS, IconName } from './icon-paths';

/** A line drawing in the color and size of the text around it. */
@Component({
  selector: 'ds-icon',
  template: `
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path [attr.d]="path()" />
    </svg>
  `,
  styleUrl: './icon.scss',
  host: {
    '[class.filled]': 'filled()',
    '[style.inline-size.px]': 'size()',
    '[style.block-size.px]': 'size()',
    '[attr.role]': 'label() ? "img" : null',
    '[attr.aria-label]': 'label() || null',
    '[attr.aria-hidden]': 'label() ? null : true',
  },
})
export class Icon {
  readonly name = input.required<IconName>();
  /** What it says. Without one it is decoration, and screen readers skip it. */
  readonly label = input<string>();
  /** In pixels. It follows the text when left out. */
  readonly size = input<number>();
  /** For something switched on, such as a favorite. */
  readonly filled = input(false);

  protected readonly path = computed(() => ICON_PATHS[this.name()]);
}
