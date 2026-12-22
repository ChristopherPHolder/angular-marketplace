import { Component, computed, input } from '@angular/core';

export type Trend = 'up' | 'down' | 'flat';

const ARROWS: Record<Trend, string> = {
  up: 'M4 11 8 5l4 6',
  down: 'M4 5l4 6 4-6',
  flat: 'M3 8h10',
};

/** One number that matters, and whether it is getting better. */
@Component({
  selector: 'ds-stat',
  templateUrl: './stat.html',
  styleUrl: './stat.scss',
})
export class Stat {
  readonly label = input.required<string>();
  /** Already formatted, such as `€1,204`. */
  readonly value = input.required<string>();

  /** Already formatted, such as `+12%`. */
  readonly change = input<string>();
  /** What it changed from, such as `compared to last week`. */
  readonly changeNote = input<string>();
  readonly trend = input<Trend>('flat');
  /** Fewer returns is good news: `goodWhen="down"`. */
  readonly goodWhen = input<'up' | 'down'>('up');

  protected readonly arrow = computed(() => ARROWS[this.trend()]);
  protected readonly mood = computed(() => {
    if (this.trend() === 'flat') return 'neutral';
    return this.trend() === this.goodWhen() ? 'good' : 'bad';
  });
}
