import { Component, computed, inject, input } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { MarketPrice } from '@marketplace/selling/repricing/util';

/** Where a price stands between those of others, and where it would go. */
@Component({
  selector: 'selling-market-scale',
  imports: [MoneyPipe, TextPipe],
  template: `<div class="track" role="img" [attr.aria-label]="words()">
      <span
        class="usual"
        [style.inset-inline-start.%]="at(market().low)"
        [style.inline-size.%]="at(market().high) - at(market().low)"
      ></span>
      <span
        class="middle"
        [style.inset-inline-start.%]="at(market().middle)"
      ></span>
      <span class="now" [style.inset-inline-start.%]="at(now())"></span>
      @if (next(); as next) {
        <span class="next" [style.inset-inline-start.%]="at(next)"></span>
      }
    </div>
    <p aria-hidden="true">
      {{
        'Usual: {low} to {high}'
          | text
            : {
                low: (money(market().low) | money),
                high: (money(market().high) | money),
              }
      }}
    </p>`,
  styles: `
    :host {
      display: block;
    }
    .track {
      position: relative;
      block-size: calc(var(--space) * 2);
      margin-block: calc(var(--space) * 2);
      border-radius: 999px;
      background: var(--color-border);
    }
    .track span {
      position: absolute;
    }
    .usual {
      inset-block: 0;
      border-radius: inherit;
      background: color-mix(in srgb, var(--color-success) 45%, transparent);
    }
    .middle {
      inset-block: 0;
      inline-size: 2px;
      background: var(--color-success);
    }
    .now,
    .next {
      inset-block-start: 50%;
      inline-size: calc(var(--space) * 4);
      block-size: calc(var(--space) * 4);
      border: 3px solid var(--color-text);
      border-radius: 50%;
      background: var(--color-surface);
      translate: -50% -50%;
    }
    :host-context([dir='rtl']) :is(.now, .next) {
      translate: 50% -50%;
    }
    .next {
      border-color: var(--color-primary);
      background: var(--color-primary);
    }
    p {
      margin: 0;
      color: var(--color-text-muted);
      font-size: 0.8125rem;
    }
  `,
})
export class MarketScale {
  private readonly texts = inject(Texts);

  readonly market = input.required<MarketPrice>();
  readonly now = input.required<number>();
  readonly next = input<number>();
  readonly currency = input.required<string>();

  /** A little room on both sides, so that no mark hangs over the edge. */
  private readonly range = computed(() => {
    const all = [
      this.market().low,
      this.market().high,
      this.now(),
      this.next() ?? this.now(),
    ];
    const lowest = Math.min(...all);
    const room = (Math.max(...all) - lowest) * 0.1 || 1;
    return { from: lowest - room, to: Math.max(...all) + room };
  });

  protected readonly words = computed(() => {
    const { low, high } = this.market();
    const say = (amount: number) => this.texts.money(this.money(amount));
    const next = this.next();
    return next === undefined
      ? this.texts.text('Costs {now}. Usual is {low} to {high}.', {
          now: say(this.now()),
          low: say(low),
          high: say(high),
        })
      : this.texts.text(
          'Costs {now}, and {next} is better. Usual is {low} to {high}.',
          {
            now: say(this.now()),
            next: say(next),
            low: say(low),
            high: say(high),
          },
        );
  });

  protected at(amount: number): number {
    const { from, to } = this.range();
    return Math.round(((amount - from) / (to - from)) * 1000) / 10;
  }

  protected money(amount: number) {
    return { amount, currency: this.currency() };
  }
}
