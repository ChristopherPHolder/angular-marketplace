import { Component, input } from '@angular/core';

/** A line between two things, with a word in it if there is content, such as "or". */
@Component({
  selector: 'ds-divider',
  template: `<span class="text"><ng-content /></span>`,
  styleUrl: './divider.scss',
  host: {
    '[class.vertical]': 'vertical()',
    '[class]': 'spacing()',
    '[attr.role]': 'decorative() ? "none" : "separator"',
    '[attr.aria-orientation]':
      'vertical() && !decorative() ? "vertical" : null',
  },
})
export class Divider {
  /** Between things next to each other, in a row. */
  readonly vertical = input(false);
  readonly spacing = input<'none' | 'small' | 'large'>('none');
  /** Only a line to look at. Screen readers skip it, but read its content. */
  readonly decorative = input(false);
}
