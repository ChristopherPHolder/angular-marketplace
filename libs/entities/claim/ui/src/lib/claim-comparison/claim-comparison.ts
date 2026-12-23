import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  CLAIM_REASON_OPTIONS,
  CLAIM_WISH_OPTIONS,
  Claim,
} from '@marketplace/entities/claim/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ClaimTitlePipe } from '../claim-title-pipe';

/** Up to four claims next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-claim-comparison',
  imports: [ClaimTitlePipe, DatePipe, MarketLink, MoneyPipe, TextPipe],
  templateUrl: './claim-comparison.html',
  styleUrl: './claim-comparison.scss',
})
export class ClaimComparison {
  readonly claims = input.required<readonly Claim[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.claims()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.claims().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    amount: [...this.compared()].sort(
      (a, b) => (b.amount?.amount ?? 0) - (a.amount?.amount ?? 0),
    )[0]?.id,
  }));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof Claim): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly CLAIM_REASON_OPTIONS = CLAIM_REASON_OPTIONS;
  protected readonly CLAIM_WISH_OPTIONS = CLAIM_WISH_OPTIONS;
}
