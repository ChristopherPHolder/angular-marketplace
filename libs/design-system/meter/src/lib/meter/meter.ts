import { Component, computed, input, inject } from '@angular/core';
import { UniqueIds } from '@marketplace/toolkit/ids';
import { Level, levelOf } from './level-of';

/** How much there is of something with known limits, such as stock or password strength. */
@Component({
  selector: 'ds-meter',
  templateUrl: './meter.html',
  styleUrl: './meter.scss',
})
export class Meter {
  readonly value = input.required<number>();
  readonly label = input.required<string>();
  /** The value in words, such as "3 of 10 left". */
  readonly valueText = input<string>();
  /** Keeps both texts for screen readers only. */
  readonly hideText = input(false);
  readonly min = input(0);
  readonly max = input(100);
  /** Where low ends and high starts. */
  readonly low = input<number>();
  readonly high = input<number>();
  /** The best value. The bar gets its color from how far off the value is. */
  readonly optimum = input<number>();
  /** Draws this many separate parts instead of one bar. */
  readonly parts = input(1);

  protected readonly labelId = inject(UniqueIds).next('ds-meter');
  protected readonly shown = computed(() =>
    Math.min(this.max(), Math.max(this.min(), this.value())),
  );
  private readonly share = computed(() => {
    const range = this.max() - this.min();
    return range > 0 ? (this.shown() - this.min()) / range : 0;
  });
  protected readonly fills = computed(() => {
    const parts = Math.max(1, Math.round(this.parts()));
    return Array.from({ length: parts }, (_, index) =>
      Math.min(1, Math.max(0, this.share() * parts - index)),
    );
  });
  protected readonly level = computed<Level>(() =>
    levelOf(this.shown(), {
      min: this.min(),
      max: this.max(),
      low: this.low(),
      high: this.high(),
      optimum: this.optimum(),
    }),
  );
}
