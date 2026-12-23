import { Component, computed, input, signal } from '@angular/core';
import { LedgerLine } from '@marketplace/account/loyalty/util';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';

const WORDS: Readonly<Record<LedgerLine['kind'], string>> = {
  order: 'Order {what}',
  reward: 'Taken: {what}',
  expired: 'Expired, from {what}',
};
const FIRST = 10;

/** Every point that came or went, and what was there afterwards. */
@Component({
  selector: 'account-points-history',
  imports: [Button, DatePipe, NumberPipe, TextPipe],
  template: `
    <ol>
      @for (line of shown(); track line.id) {
        <li>
          <span>
            {{ words[line.kind] | text: { what: (line.what | text) } }}
            <time [attr.datetime]="line.at">{{ line.at | date }}</time>
          </span>
          <span class="points">
            <strong [class.gone]="line.points < 0">{{
              line.points | number: signed
            }}</strong>
            <small>{{
              '{points} afterwards' | text: { points: (line.balance | number) }
            }}</small>
          </span>
        </li>
      } @empty {
        <li>{{ 'Your first order brings your first points.' | text }}</li>
      }
    </ol>
    @if (shown().length < lines().length) {
      <button
        dsButton
        variant="secondary"
        type="button"
        (click)="count.set(count() + 20)"
      >
        {{ 'Show earlier ones' | text }}
      </button>
    }
  `,
  styles: `
    ol {
      margin: 0 0 calc(var(--space) * 4);
      padding: 0;
      list-style: none;
    }
    li {
      display: flex;
      justify-content: space-between;
      gap: calc(var(--space) * 4);
      padding-block: calc(var(--space) * 3);
      border-block-end: 1px solid var(--color-border);
    }
    time,
    small {
      display: block;
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
    .points {
      flex: none;
      text-align: end;
      font-variant-numeric: tabular-nums;
    }
    .gone {
      color: var(--color-text-muted);
    }
  `,
})
export class PointsHistory {
  readonly lines = input.required<readonly LedgerLine[]>();

  protected readonly words = WORDS;
  protected readonly signed = {
    signDisplay: 'exceptZero',
  } as const satisfies Intl.NumberFormatOptions;
  protected readonly count = signal(FIRST);
  protected readonly shown = computed(() =>
    this.lines().slice(0, this.count()),
  );
}
