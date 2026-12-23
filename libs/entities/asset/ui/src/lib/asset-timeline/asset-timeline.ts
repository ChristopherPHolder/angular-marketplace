import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  ASSET_CONDITION_OPTIONS,
  ASSET_KIND_OPTIONS,
  Asset,
} from '@marketplace/entities/asset/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { AssetTitlePipe } from '../asset-title-pipe';

/** Things to lend in the order of service due, month by month. */
@Component({
  selector: 'entity-asset-timeline',
  imports: [
    AssetTitlePipe,
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './asset-timeline.html',
  styleUrl: './asset-timeline.scss',
})
export class AssetTimeline {
  readonly assets = input.required<readonly Asset[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.assets()
      .filter((one) => one.serviceDueAt)
      .sort((a, b) =>
        (a.serviceDueAt ?? '').localeCompare(b.serviceDueAt ?? ''),
      );
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Asset[]>();
    for (const one of dated) {
      const month = (one.serviceDueAt ?? '').slice(0, 7);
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
  protected readonly ASSET_KIND_OPTIONS = ASSET_KIND_OPTIONS;
  protected readonly ASSET_CONDITION_OPTIONS = ASSET_CONDITION_OPTIONS;
}
