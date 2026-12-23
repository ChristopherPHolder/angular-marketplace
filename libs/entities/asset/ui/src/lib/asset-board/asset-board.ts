import { Component, computed, input } from '@angular/core';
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
import { MarketLink } from '@marketplace/core/navigation/ui';

import { AssetTitlePipe } from '../asset-title-pipe';

/** Things to lend in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-asset-board',
  imports: [AssetTitlePipe, MarketLink, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './asset-board.html',
  styleUrl: './asset-board.scss',
})
export class AssetBoard {
  readonly assets = input.required<readonly Asset[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    ASSET_STATUSES.map((status) => {
      const all = this.assets().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.dayRate?.amount ?? 0), 0),
      };
    }),
  );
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
}
