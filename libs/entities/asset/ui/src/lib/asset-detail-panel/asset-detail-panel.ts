import { Component, input, signal } from '@angular/core';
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

import { AssetTitlePipe } from '../asset-title-pipe';

/** Everything about one thing to lend beside a list, in groups that fold. */
@Component({
  selector: 'entity-asset-detail-panel',
  imports: [AssetTitlePipe, DatePipe, MoneyPipe, TextPipe],
  templateUrl: './asset-detail-panel.html',
  styleUrl: './asset-detail-panel.scss',
})
export class AssetDetailPanel {
  readonly asset = input.required<Asset>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly ASSET_KIND_OPTIONS = ASSET_KIND_OPTIONS;
  protected readonly ASSET_CONDITION_OPTIONS = ASSET_CONDITION_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.asset().id);
    this.copied.set(true);
  }
}
