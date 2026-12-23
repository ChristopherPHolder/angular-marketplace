import {
  Component,
  booleanAttribute,
  input,
  output,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import { TimeEntry } from '@marketplace/entities/time-entry/model';

import { TimeEntryBoard } from '../time-entry-board/time-entry-board';
import { TimeEntryMonth } from '../time-entry-month/time-entry-month';
import { TimeEntryTimeline } from '../time-entry-timeline/time-entry-timeline';
import { TimeEntryComparison } from '../time-entry-comparison/time-entry-comparison';
import { TimeEntryBreakdown } from '../time-entry-breakdown/time-entry-breakdown';
import { TimeEntryListSheet } from '../time-entry-list-sheet/time-entry-list-sheet';
import { TimeEntryBulk } from '../time-entry-bulk/time-entry-bulk';

/** The time entries of a page, seen the way somebody picks. What is put inside is the usual list. */
@Component({
  selector: 'entity-time-entry-ways',
  imports: [
    TextPipe,
    TimeEntryBoard,
    TimeEntryBreakdown,
    TimeEntryBulk,
    TimeEntryComparison,
    TimeEntryListSheet,
    TimeEntryMonth,
    TimeEntryTimeline,
  ],
  templateUrl: './time-entry-ways.html',
  styleUrl: './time-entry-ways.scss',
})
export class TimeEntryWays {
  readonly timeEntries = input.required<readonly TimeEntry[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();
  /** Whether the page can move them on. */
  readonly editable = input(false, { transform: booleanAttribute });
  readonly moved = output<{
    readonly ids: readonly string[];
    readonly status: TimeEntry['status'];
  }>();

  protected readonly way = signal('list');
}
