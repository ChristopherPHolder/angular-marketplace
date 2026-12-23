import { Component, input } from '@angular/core';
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

import { AssetLabel } from '../asset-label/asset-label';
import { AssetTitlePipe } from '../asset-title-pipe';

/** One thing to lend on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-asset-print-sheet',
  imports: [AssetLabel, AssetTitlePipe, DatePipe, MoneyPipe, TextPipe],
  templateUrl: './asset-print-sheet.html',
  styleUrl: './asset-print-sheet.scss',
})
export class AssetPrintSheet {
  readonly asset = input.required<Asset>();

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
