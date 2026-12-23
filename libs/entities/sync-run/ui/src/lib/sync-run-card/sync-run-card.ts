import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { SyncRun } from '@marketplace/entities/sync-run/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { SyncRunHighlight } from '../sync-run-highlight/sync-run-highlight';
import { SyncRunLabel } from '../sync-run-label/sync-run-label';
import { SyncRunTitlePipe } from '../sync-run-title-pipe';

/** Sync run for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-sync-run-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    SyncRunHighlight,
    SyncRunLabel,
    SyncRunTitlePipe,
    TextPipe,
  ],
  templateUrl: './sync-run-card.html',
  styleUrl: './sync-run-card.scss',
})
export class SyncRunCard {
  readonly syncRun = input.required<SyncRun>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
