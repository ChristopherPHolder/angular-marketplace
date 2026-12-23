import { Component, computed, input } from '@angular/core';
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

import { AssetTitlePipe } from '../asset-title-pipe';

/** All things to lend as one table for paper, with sums below. */
@Component({
  selector: 'entity-asset-list-sheet',
  imports: [AssetTitlePipe, DatePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './asset-list-sheet.html',
  styleUrl: './asset-list-sheet.scss',
})
export class AssetListSheet {
  readonly assets = input.required<readonly Asset[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.assets();
    return {
      dayRate: all.reduce(
        (total, one) => total + (one.dayRate?.amount ?? 0),
        0,
      ),
      deposit: all.reduce(
        (total, one) => total + (one.deposit?.amount ?? 0),
        0,
      ),
    };
  });
  protected readonly currency = computed(
    () => this.assets().find((one) => one.dayRate)?.dayRate?.currency ?? 'EUR',
  );
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly ASSET_KIND_OPTIONS = ASSET_KIND_OPTIONS;
  protected readonly ASSET_CONDITION_OPTIONS = ASSET_CONDITION_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
