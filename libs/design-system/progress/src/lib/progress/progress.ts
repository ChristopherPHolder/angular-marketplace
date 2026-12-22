import { Component, computed, input } from '@angular/core';

/** How far something got. How full something is, such as storage, is `ds-meter`. */
@Component({
  selector: 'ds-progress',
  template: `
    @if (shape() === 'ring') {
      <svg viewBox="0 0 36 36" aria-hidden="true">
        <circle class="track" cx="18" cy="18" r="16" />
        <circle
          class="done"
          cx="18"
          cy="18"
          r="16"
          pathLength="100"
          [style.stroke-dashoffset]="100 - percent()"
        />
      </svg>
    } @else {
      <span class="track">
        <span class="done" [style.inline-size.%]="percent()"></span>
      </span>
    }
    <span class="content"><ng-content /></span>
  `,
  styleUrl: './progress.scss',
  host: {
    role: 'progressbar',
    '[class]': 'shape() + " " + tone()',
    '[class.unknown]': 'value() === undefined',
    '[attr.aria-label]': 'label()',
    '[attr.aria-valuemin]': '0',
    '[attr.aria-valuemax]': 'max()',
    '[attr.aria-valuenow]': 'value()',
    '[attr.aria-valuetext]': 'valueText()',
  },
})
export class Progress {
  /** Leave it out while nobody knows how long it takes. */
  readonly value = input<number>();
  readonly max = input(100);
  /** What is progressing, for screen readers. */
  readonly label = input.required<string>();
  /** The progress in words, when a percentage says too little: "2 of 5 photos". */
  readonly valueText = input<string>();
  readonly shape = input<'bar' | 'ring'>('bar');
  readonly tone = input<'primary' | 'success' | 'warning' | 'danger'>(
    'primary',
  );

  protected readonly percent = computed(() => {
    const value = this.value();
    // A bit of the bar, which moves around.
    if (value === undefined) return 30;
    if (this.max() <= 0) return 0;
    return Math.min(100, Math.max(0, (value / this.max()) * 100));
  });
}
