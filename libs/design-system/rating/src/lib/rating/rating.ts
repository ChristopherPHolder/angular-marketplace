import { Component, computed, input } from '@angular/core';
import { RatingStar } from '../rating-star/rating-star';

/** Shows how something was rated. What people rate with is `ds-rating-input`. */
@Component({
  selector: 'ds-rating',
  imports: [RatingStar],
  template: `
    <span class="stars" role="img" [attr.aria-label]="label()">
      @for (fill of fills(); track $index) {
        <ds-rating-star [fill]="fill" />
      }
    </span>
    @if (valueText(); as text) {
      <span class="value" aria-hidden="true">{{ text }}</span>
    }
    <ng-content />
  `,
  styleUrl: './rating.scss',
})
export class Rating {
  readonly value = input.required<number>();
  readonly max = input(5);
  /** The rating in words, such as "4.5 out of 5 stars". */
  readonly label = input.required<string>();
  /** The number to show next to the stars, written the way the reader does. */
  readonly valueText = input<string>();

  protected readonly fills = computed(() =>
    Array.from({ length: this.max() }, (_, index) =>
      Math.min(1, Math.max(0, this.value() - index)),
    ),
  );
}
