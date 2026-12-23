import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { TimeEntry } from '@marketplace/entities/time-entry/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { TimeEntryHighlight } from '../time-entry-highlight/time-entry-highlight';
import { TimeEntryLabel } from '../time-entry-label/time-entry-label';
import { TimeEntryTitlePipe } from '../time-entry-title-pipe';

/** Time entry for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-time-entry-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    TextPipe,
    TimeEntryHighlight,
    TimeEntryLabel,
    TimeEntryTitlePipe,
  ],
  templateUrl: './time-entry-card.html',
  styleUrl: './time-entry-card.scss',
})
export class TimeEntryCard {
  readonly timeEntry = input.required<TimeEntry>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
