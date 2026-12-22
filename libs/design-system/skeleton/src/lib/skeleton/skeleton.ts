import { Component, computed, input } from '@angular/core';

export type SkeletonShape = 'text' | 'block' | 'circle';

/**
 * Holds the place of something that is still loading, in the size it will have.
 * Put it in a `ds-skeleton-group`, which tells screen readers what is going on.
 */
@Component({
  selector: 'ds-skeleton',
  template: `
    @for (line of bars(); track line) {
      <span class="bar"></span>
    }
  `,
  styleUrl: './skeleton.scss',
  host: {
    'aria-hidden': 'true',
    '[class]': 'shape()',
    '[style.inline-size]': 'width()',
    '[style.block-size]': 'height()',
    '[style.aspect-ratio]': 'ratio()',
  },
})
export class Skeleton {
  readonly shape = input<SkeletonShape>('text');
  /** How many lines of text it stands for. The last of several is shorter. */
  readonly lines = input(1);
  /** Any CSS length. It fills its space by default. */
  readonly width = input<string>();
  readonly height = input<string>();
  /** Width to height, such as `4 / 3`, for pictures. */
  readonly ratio = input<string>();

  protected readonly bars = computed(() =>
    Array.from(
      { length: this.shape() === 'text' ? Math.max(1, this.lines()) : 1 },
      (_, index) => index,
    ),
  );
}
