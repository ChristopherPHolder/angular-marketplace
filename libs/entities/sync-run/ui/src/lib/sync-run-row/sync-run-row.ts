import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  SYNC_RUN_DIRECTION_OPTIONS,
  SyncRun,
  syncRunOption,
} from '@marketplace/entities/sync-run/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { SyncRunLabel } from '../sync-run-label/sync-run-label';
import { SyncRunTitlePipe } from '../sync-run-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-sync-run-row',
  imports: [
    Badge,
    CardLink,
    Icon,
    MarketLink,
    NumberPipe,
    SyncRunLabel,
    SyncRunTitlePipe,
    TextPipe,
  ],
  templateUrl: './sync-run-row.html',
  styleUrl: './sync-run-row.scss',
})
export class SyncRunRow {
  readonly syncRun = input.required<SyncRun>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly directionOption = computed(() =>
    syncRunOption(SYNC_RUN_DIRECTION_OPTIONS, this.syncRun().direction),
  );
}
