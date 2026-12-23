import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  ASSET_CONDITION_OPTIONS,
  ASSET_KIND_OPTIONS,
  Asset,
} from '@marketplace/entities/asset/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { AssetTitlePipe } from '../asset-title-pipe';

/** Up to four things to lend next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-asset-comparison',
  imports: [AssetTitlePipe, DatePipe, MarketLink, MoneyPipe, TextPipe],
  templateUrl: './asset-comparison.html',
  styleUrl: './asset-comparison.scss',
})
export class AssetComparison {
  readonly assets = input.required<readonly Asset[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.assets()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.assets().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    dayRate: [...this.compared()].sort(
      (a, b) => (b.dayRate?.amount ?? 0) - (a.dayRate?.amount ?? 0),
    )[0]?.id,
    deposit: [...this.compared()].sort(
      (a, b) => (b.deposit?.amount ?? 0) - (a.deposit?.amount ?? 0),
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

  protected differs(field: keyof Asset): boolean {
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
  protected readonly ASSET_KIND_OPTIONS = ASSET_KIND_OPTIONS;
  protected readonly ASSET_CONDITION_OPTIONS = ASSET_CONDITION_OPTIONS;
}
