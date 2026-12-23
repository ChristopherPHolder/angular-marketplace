import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  ASSET_STATUSES,
  Asset,
  assetOption,
} from '@marketplace/entities/asset/model';

/** Where it stands, in a word and a color: available, lent out, in the workshop, retired. */
@Component({
  selector: 'entity-asset-label',
  imports: [Badge, TextPipe],
  templateUrl: './asset-label.html',
  styleUrl: './asset-label.scss',
})
export class AssetLabel {
  readonly asset = input.required<Asset>();

  protected readonly status = computed(() =>
    assetOption(ASSET_STATUSES, this.asset().status),
  );
}
