import { Component, computed, input, signal } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Timeline, TimelineItem } from '@marketplace/design-system/timeline';

/** One thing that happened, in the words of the page. */
export interface LogEntry {
  readonly id: string;
  readonly at: string;
  /** Nothing when it happened by itself. */
  readonly personName?: string;
  /** What it was, such as `Price changed`. */
  readonly label: string;
  /** What it was before, and what it is now, ready to read. */
  readonly from?: string;
  readonly to?: string;
  /** What the person wrote about it. */
  readonly text?: string;
}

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
