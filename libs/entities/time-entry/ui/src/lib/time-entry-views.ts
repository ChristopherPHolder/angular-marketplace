import { KindViews } from '@marketplace/core/kinds/util';
import {
  TimeEntry,
  TIME_ENTRY_KIND,
} from '@marketplace/entities/time-entry/model';
import { TimeEntryHighlight } from './time-entry-highlight/time-entry-highlight';

/** What only time entries have, for the views and pages that all kinds share. */
export const TIME_ENTRY_VIEWS: KindViews<TimeEntry> = {
  kind: TIME_ENTRY_KIND,
  highlight: TimeEntryHighlight,
};
