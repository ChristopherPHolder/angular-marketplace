import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  PARTNER_KIND_OPTIONS,
  PARTNER_LEVEL_OPTIONS,
  Partner,
} from '@marketplace/entities/partner/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { PartnerTitlePipe } from '../partner-title-pipe';

/** Up to four partners next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-partner-comparison',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    PartnerTitlePipe,
    TextPipe,
  ],
  templateUrl: './partner-comparison.html',
  styleUrl: './partner-comparison.scss',
})
export class PartnerComparison {
  readonly partners = input.required<readonly Partner[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.partners()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.partners().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    earned: [...this.compared()].sort(
      (a, b) => (b.earned?.amount ?? 0) - (a.earned?.amount ?? 0),
    )[0]?.id,
    commission: [...this.compared()].sort(
      (a, b) => (b.commission ?? 0) - (a.commission ?? 0),
    )[0]?.id,
    orders: [...this.compared()].sort(
      (a, b) => (b.orders ?? 0) - (a.orders ?? 0),
    )[0]?.id,
    paid: [...this.compared()].sort(
      (a, b) => (b.paid?.amount ?? 0) - (a.paid?.amount ?? 0),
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

  protected differs(field: keyof Partner): boolean {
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
  protected readonly PARTNER_KIND_OPTIONS = PARTNER_KIND_OPTIONS;
  protected readonly PARTNER_LEVEL_OPTIONS = PARTNER_LEVEL_OPTIONS;
}
