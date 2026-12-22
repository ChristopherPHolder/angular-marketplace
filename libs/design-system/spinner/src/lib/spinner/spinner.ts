import { Component, booleanAttribute, computed, input } from '@angular/core';

export type SpinnerSize = 'small' | 'medium' | 'large';

/**
 * Shows that something is going on, in the color of the text around it.
 * Next to a text that says so already, such as in a button, leave out the label.
 */
@Component({
  selector: 'ds-spinner',
  template: `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle class="track" cx="12" cy="12" r="9.5" />
      <circle class="arc" cx="12" cy="12" r="9.5" pathLength="100" />
    </svg>
    @if (label(); as label) {
      <span [class.hidden]="!showLabel()">{{ label }}</span>
    }
  `,
  styleUrl: './spinner.scss',
  host: {
    '[class]': 'size()',
    '[attr.role]': 'label() ? "status" : null',
    '[attr.aria-hidden]': 'label() ? null : true',
    '[style.animation-delay]': 'appearsAfter()',
  },
})
export class Spinner {
  /** What is going on, for screen readers. */
  readonly label = input<string>();
  /** Shows the label to everyone. */
  readonly showLabel = input(false, { transform: booleanAttribute });
  readonly size = input<SpinnerSize>('medium');
  /** Milliseconds to stay invisible, so that quick work doesn't flash. */
  readonly delay = input(0);

  protected readonly appearsAfter = computed(() => `${this.delay()}ms`);
}
