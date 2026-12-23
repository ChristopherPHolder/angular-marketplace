import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  ASSET_STATUSES,
  Asset,
  nextAssetStatuses,
} from '@marketplace/entities/asset/model';

/** Every status one thing to lend can have, where it is now and what may come next. */
@Component({
  selector: 'entity-asset-flow',
  imports: [TextPipe],
  templateUrl: './asset-flow.html',
  styleUrl: './asset-flow.scss',
})
export class AssetFlow {
  readonly asset = input.required<Asset>();

  protected readonly looking = linkedSignal(() => this.asset().status);
  protected readonly steps = computed(() => {
    const next = nextAssetStatuses(this.asset());
    return ASSET_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.asset().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextAssetStatuses({ ...this.asset(), status: this.looking() });
    return ASSET_STATUSES.filter(({ value }) => next.includes(value));
  });
}
