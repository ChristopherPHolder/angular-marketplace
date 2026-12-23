import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  APP_CATEGORY_OPTIONS,
  APP_PRICING_OPTIONS,
  App,
} from '@marketplace/entities/app/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { AppTitlePipe } from '../app-title-pipe';

/** Up to four apps next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-app-comparison',
  imports: [
    AppTitlePipe,
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './app-comparison.html',
  styleUrl: './app-comparison.scss',
})
export class AppComparison {
  readonly apps = input.required<readonly App[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.apps()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.apps().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    price: [...this.compared()].sort(
      (a, b) => (b.price?.amount ?? 0) - (a.price?.amount ?? 0),
    )[0]?.id,
    version: [...this.compared()].sort(
      (a, b) => (b.version ?? 0) - (a.version ?? 0),
    )[0]?.id,
    installs: [...this.compared()].sort(
      (a, b) => (b.installs ?? 0) - (a.installs ?? 0),
    )[0]?.id,
    rating: [...this.compared()].sort(
      (a, b) => (b.rating ?? 0) - (a.rating ?? 0),
    )[0]?.id,
    reviews: [...this.compared()].sort(
      (a, b) => (b.reviews ?? 0) - (a.reviews ?? 0),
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

  protected differs(field: keyof App): boolean {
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
  protected readonly APP_CATEGORY_OPTIONS = APP_CATEGORY_OPTIONS;
  protected readonly APP_PRICING_OPTIONS = APP_PRICING_OPTIONS;
}
