import { Component, input } from '@angular/core';

/**
 * The place on the screen where toasts appear. Keep it on the page while it is empty:
 * screen readers only read out what is added to a region they already know.
 */
@Component({
  selector: 'ds-toast-region',
  template: '<ng-content />',
  styleUrl: './toast-region.scss',
  host: {
    role: 'region',
    'aria-live': 'polite',
    '[attr.aria-label]': 'label()',
    '[class]': 'position()',
  },
})
export class ToastRegion {
  readonly label = input.required<string>();
  /**
   * On a narrow screen they span the width at that edge. There, the bottom
   * often belongs to tabs and the thumb: a `corner` is at the top then.
   */
  readonly position = input<
    'bottom' | 'bottom-end' | 'top' | 'top-end' | 'corner'
  >('bottom');
}
