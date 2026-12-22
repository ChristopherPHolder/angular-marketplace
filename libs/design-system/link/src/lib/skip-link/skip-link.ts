import { Component, input } from '@angular/core';

/**
 * The first thing on a page for people who use the keyboard: jumps over the
 * menu. Only visible with focus. The target needs `tabindex="-1"`.
 */
@Component({
  // eslint-disable-next-line @angular-eslint/component-selector -- a real <button>: a link to `#content` leaves the page when there is a <base>
  selector: 'button[dsSkipLink]',
  template: '<ng-content />',
  styleUrl: './skip-link.scss',
  host: { type: 'button', '(click)': 'dsSkipLink().focus()' },
})
export class SkipLink {
  readonly dsSkipLink = input.required<HTMLElement>();
}
