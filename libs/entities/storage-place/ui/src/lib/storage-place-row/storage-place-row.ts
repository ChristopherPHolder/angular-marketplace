import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  STORAGE_PLACE_ZONE_OPTIONS,
  StoragePlace,
  storagePlaceOption,
} from '@marketplace/entities/storage-place/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { StoragePlaceLabel } from '../storage-place-label/storage-place-label';
import { StoragePlaceTitlePipe } from '../storage-place-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-storage-place-row',
  imports: [
    Badge,
    CardLink,
    Icon,
    MarketLink,
    NumberPipe,
    StoragePlaceLabel,
    StoragePlaceTitlePipe,
    TextPipe,
  ],
  templateUrl: './storage-place-row.html',
  styleUrl: './storage-place-row.scss',
})
export class StoragePlaceRow {
  readonly storagePlace = input.required<StoragePlace>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly zoneOption = computed(() =>
    storagePlaceOption(STORAGE_PLACE_ZONE_OPTIONS, this.storagePlace().zone),
  );
}
