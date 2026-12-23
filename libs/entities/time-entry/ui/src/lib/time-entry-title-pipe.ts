import { Pipe, PipeTransform } from '@angular/core';
import {
  TimeEntry,
  timeEntryTitle,
} from '@marketplace/entities/time-entry/model';

/** What it is called: `{{ timeEntry | timeEntryTitle }}`. Nothing while there is none. */
@Pipe({ name: 'timeEntryTitle' })
export class TimeEntryTitlePipe implements PipeTransform {
  transform(timeEntry: TimeEntry | null | undefined): string {
    return timeEntry ? timeEntryTitle(timeEntry) : '';
  }
}
