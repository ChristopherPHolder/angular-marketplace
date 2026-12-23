import { Component, computed, inject, input } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketStore } from '@marketplace/core/configuration/util';
import { RulesTrial } from '@marketplace/operations/fraud/util';

const MOST_SHOWN = 5;

/** What rules would have done with the payments of the past. */
@Component({
  selector: 'operations-rules-test',
  imports: [MoneyPipe, TextPipe],
  templateUrl: './rules-test.html',
  styleUrl: './rules-test.scss',
})
export class RulesTest {
  readonly trial = input.required<RulesTrial>();
  /** What the rules do that count now. */
  readonly before = input.required<RulesTrial>();

  private readonly market = inject(MarketStore);

  protected readonly rows = computed(() => {
    const [now, before] = [this.trial(), this.before()];
    return [
      { label: 'To look at', count: now.found, by: now.found - before.found },
      {
        label: 'Fraud found',
        count: now.caught,
        by: now.caught - before.caught,
      },
      {
        label: 'Fraud missed',
        count: now.missed,
        by: now.missed - before.missed,
      },
      {
        label: 'Disturbed for nothing',
        count: now.falseAlarms,
        by: now.falseAlarms - before.falseAlarms,
      },
    ].map((row) => ({
      ...row,
      change: row.by > 0 ? `+${row.by}` : `${row.by}`,
    }));
  });
  protected readonly saved = computed(() => ({
    amount: this.trial().saved,
    currency: this.market.configuration().currency,
  }));
  protected readonly news = computed(() =>
    this.trial()
      .news.slice(0, MOST_SHOWN)
      .map((one) => ({
        ...one,
        amount: {
          amount: one.facts.amount,
          currency: this.market.configuration().currency,
        },
      })),
  );
  protected readonly others = computed(
    () => this.trial().news.length - this.news().length,
  );
}
