import { Component, booleanAttribute, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { compareWith } from '@marketplace/core/reporting/util';

const SIGNS = { up: '▲', down: '▼', same: '=' };
const WORDS = {
  up: 'More than before',
  down: 'Less than before',
  same: 'Same',
};
const PERCENT: Intl.NumberFormatOptions = {
  style: 'percent',
  maximumFractionDigits: 1,
  signDisplay: 'exceptZero',
};

/** How a number changed since the period before. Never says it with color alone. */
@Component({
  selector: 'core-change',
  imports: [NumberPipe, TextPipe],
  template: `
    @let one = change();
    <span aria-hidden="true">{{ signs[one.direction] }}</span>
    @if (one.share === undefined) {
      {{ 'New' | text }}
    } @else {
      {{ one.share | number: percent }}
    }
    <span class="words">{{ words[one.direction] | text }}</span>
  `,
  styles: `
    :host {
      display: inline-block;
      position: relative;
      color: var(--color-text-muted);
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }

    :host(.good) {
      color: var(--color-success);
    }

    :host(.bad) {
      color: var(--color-danger);
    }

    .words {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      overflow: hidden;
      clip-path: inset(50%);
    }
  `,
  host: { '[class]': 'meaning()' },
})
export class Change {
  readonly value = input.required<number>();
  readonly before = input.required<number>();
  /** For numbers that should be low, such as returns. */
  readonly lessIsBetter = input(false, { transform: booleanAttribute });

  protected readonly signs = SIGNS;
  protected readonly words = WORDS;
  protected readonly percent = PERCENT;
  protected readonly change = computed(() =>
    compareWith(this.value(), this.before()),
  );
  protected readonly meaning = computed(() => {
    const { direction } = this.change();
    if (direction === 'same') return '';
    return (direction === 'up') === this.lessIsBetter() ? 'bad' : 'good';
  });
}
