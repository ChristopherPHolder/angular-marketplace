import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  ASSET_CONDITION_OPTIONS,
  ASSET_KIND_OPTIONS,
  ASSET_STATUSES,
  Asset,
} from '@marketplace/entities/asset/model';

/** How many things to lend there are of each kind and what they add up to. */
@Component({
  selector: 'entity-asset-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './asset-breakdown.html',
  styleUrl: './asset-breakdown.scss',
})
export class AssetBreakdown {
  readonly assets = input.required<readonly Asset[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'kind' | 'condition'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status'
        ? ASSET_STATUSES
        : by === 'kind'
          ? ASSET_KIND_OPTIONS
          : ASSET_CONDITION_OPTIONS;
    const all = this.assets();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce(
          (total, one) => total + (one.dayRate?.amount ?? 0),
          0,
        ),
      };
    });
  });
  protected readonly currency = computed(
    () => this.assets().find((one) => one.dayRate)?.dayRate?.currency ?? 'EUR',
  );
}
