import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import {
  ASSET_CONDITION_OPTIONS,
  Asset,
  assetOption,
} from '@marketplace/entities/asset/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { AssetLabel } from '../asset-label/asset-label';
import { AssetTitlePipe } from '../asset-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-asset-row',
  imports: [
    AssetLabel,
    AssetTitlePipe,
    Badge,
    CardLink,
    DatePipe,
    Image,
    MarketLink,
    MoneyPipe,
    TextPipe,
  ],
  templateUrl: './asset-row.html',
  styleUrl: './asset-row.scss',
})
export class AssetRow {
  readonly asset = input.required<Asset>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly conditionOption = computed(() =>
    assetOption(ASSET_CONDITION_OPTIONS, this.asset().condition),
  );
}
