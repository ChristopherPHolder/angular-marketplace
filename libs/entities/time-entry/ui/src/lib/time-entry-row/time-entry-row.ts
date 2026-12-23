import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  TIME_ENTRY_SOURCE_OPTIONS,
  TimeEntry,
  timeEntryOption,
} from '@marketplace/entities/time-entry/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { TimeEntryLabel } from '../time-entry-label/time-entry-label';
import { TimeEntryTitlePipe } from '../time-entry-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-time-entry-row',
  imports: [
    Badge,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    NumberPipe,
    TextPipe,
    TimeEntryLabel,
    TimeEntryTitlePipe,
  ],
  templateUrl: './time-entry-row.html',
  styleUrl: './time-entry-row.scss',
})
export class TimeEntryRow {
  readonly timeEntry = input.required<TimeEntry>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly sourceOption = computed(() =>
    timeEntryOption(TIME_ENTRY_SOURCE_OPTIONS, this.timeEntry().source),
  );
}
