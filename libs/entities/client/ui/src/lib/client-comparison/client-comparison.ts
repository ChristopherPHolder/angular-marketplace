import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  CLIENT_PACKAGE_OPTIONS,
  Client,
} from '@marketplace/entities/client/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ClientTitlePipe } from '../client-title-pipe';

/** Up to four clients next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-client-comparison',
  imports: [
    ClientTitlePipe,
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './client-comparison.html',
  styleUrl: './client-comparison.scss',
})
export class ClientComparison {
  readonly clients = input.required<readonly Client[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.clients()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.clients().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    monthlyFee: [...this.compared()].sort(
      (a, b) => (b.monthlyFee?.amount ?? 0) - (a.monthlyFee?.amount ?? 0),
    )[0]?.id,
    markets: [...this.compared()].sort(
      (a, b) => (b.markets ?? 0) - (a.markets ?? 0),
    )[0]?.id,
    usage: [...this.compared()].sort(
      (a, b) => (b.usage ?? 0) - (a.usage ?? 0),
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

  protected differs(field: keyof Client): boolean {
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
  protected readonly CLIENT_PACKAGE_OPTIONS = CLIENT_PACKAGE_OPTIONS;
}
