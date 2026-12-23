import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  CLAIM_REASON_OPTIONS,
  CLAIM_WISH_OPTIONS,
  Claim,
} from '@marketplace/entities/claim/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ClaimTitlePipe } from '../claim-title-pipe';

/** Claims in the order of answer until, month by month. */
@Component({
  selector: 'entity-claim-timeline',
  imports: [
    ClaimTitlePipe,
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './claim-timeline.html',
  styleUrl: './claim-timeline.scss',
})
export class ClaimTimeline {
  readonly claims = input.required<readonly Claim[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.claims()
      .filter((one) => one.answerBy)
      .sort((a, b) => (a.answerBy ?? '').localeCompare(b.answerBy ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Claim[]>();
    for (const one of dated) {
      const month = (one.answerBy ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly CLAIM_REASON_OPTIONS = CLAIM_REASON_OPTIONS;
  protected readonly CLAIM_WISH_OPTIONS = CLAIM_WISH_OPTIONS;
}
