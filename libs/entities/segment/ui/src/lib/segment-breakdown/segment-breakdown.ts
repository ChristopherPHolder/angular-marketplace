import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  SEGMENT_MATCH_OPTIONS,
  SEGMENT_STATUSES,
  Segment,
} from '@marketplace/entities/segment/model';

/** How many segments there are of each kind and what they add up to. */
@Component({
  selector: 'entity-segment-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './segment-breakdown.html',
  styleUrl: './segment-breakdown.scss',
})
export class SegmentBreakdown {
  readonly segments = input.required<readonly Segment[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'match'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? SEGMENT_STATUSES : SEGMENT_MATCH_OPTIONS;
    const all = this.segments();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.size ?? 0), 0),
      };
    });
  });
}
