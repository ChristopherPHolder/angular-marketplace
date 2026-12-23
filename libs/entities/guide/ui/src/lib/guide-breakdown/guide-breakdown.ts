import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  GUIDE_KIND_OPTIONS,
  GUIDE_STATUSES,
  Guide,
} from '@marketplace/entities/guide/model';

/** How many guides there are of each kind and what they add up to. */
@Component({
  selector: 'entity-guide-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './guide-breakdown.html',
  styleUrl: './guide-breakdown.scss',
})
export class GuideBreakdown {
  readonly guides = input.required<readonly Guide[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'kind'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? GUIDE_STATUSES : GUIDE_KIND_OPTIONS;
    const all = this.guides();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.minutes ?? 0), 0),
      };
    });
  });
}
