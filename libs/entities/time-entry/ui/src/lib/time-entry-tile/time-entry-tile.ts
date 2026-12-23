import { Component, input } from '@angular/core';
import { NumberPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { TimeEntry } from '@marketplace/entities/time-entry/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { TimeEntryTitlePipe } from '../time-entry-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-time-entry-tile',
  imports: [CardLink, Icon, MarketLink, NumberPipe, TimeEntryTitlePipe],
  templateUrl: './time-entry-tile.html',
  styleUrl: './time-entry-tile.scss',
})
export class TimeEntryTile {
  readonly timeEntry = input.required<TimeEntry>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
