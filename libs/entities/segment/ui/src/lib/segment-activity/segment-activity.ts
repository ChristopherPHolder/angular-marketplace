import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Segment } from '@marketplace/entities/segment/model';

import { SegmentTitlePipe } from '../segment-title-pipe';

/** What happened to one segment and what is still ahead, from its dates. */
@Component({
  selector: 'entity-segment-activity',
  imports: [DatePipe, NumberPipe, SegmentTitlePipe, TextPipe],
  templateUrl: './segment-activity.html',
  styleUrl: './segment-activity.scss',
})
export class SegmentActivity {
  readonly segment = input.required<Segment>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [{ label: 'Updated', at: this.segment().updatedAt }]
      .flatMap(({ label, at }) =>
        at ? [{ label, at, isAhead: at > now }] : [],
      )
      .filter(({ isAhead }) => !this.pastOnly() || !isAhead)
      .sort((a, b) => a.at.localeCompare(b.at));
    return all.map((moment, index) => ({
      ...moment,
      days: index
        ? Math.round(
            (Date.parse(moment.at) - Date.parse(all[index - 1].at)) /
              86_400_000,
          )
        : undefined,
    }));
  });
}
