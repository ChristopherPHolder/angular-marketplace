import { Component, computed, input, signal } from '@angular/core';
import { LogEntry } from '@marketplace/core/activity/util';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Timeline, TimelineItem } from '@marketplace/design-system/timeline';

/** Enough to see what is going on lately, without pushing the page away. */
const FEW = 6;

/** What happened to something, the latest first: `<core-activity-log [entries]="history()" />`. */
@Component({
  selector: 'core-activity-log',
  imports: [Button, DatePipe, TextPipe, Timeline, TimelineItem],
  templateUrl: './activity-log.html',
  styleUrl: './activity-log.scss',
})
export class ActivityLog {
  readonly entries = input.required<readonly LogEntry[]>();

  protected readonly showsAll = signal(false);
  private readonly newestFirst = computed(() =>
    this.entries().toSorted((a, b) => b.at.localeCompare(a.at)),
  );
  protected readonly shown = computed(() =>
    this.showsAll() ? this.newestFirst() : this.newestFirst().slice(0, FEW),
  );
  protected readonly hasMore = computed(
    () => this.shown().length < this.entries().length,
  );
}
