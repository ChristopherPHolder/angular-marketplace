import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Training } from '@marketplace/entities/training/model';

import { TrainingTitlePipe } from '../training-title-pipe';

/** What happened to one training and what is still ahead, from its dates. */
@Component({
  selector: 'entity-training-activity',
  imports: [DatePipe, NumberPipe, TextPipe, TrainingTitlePipe],
  templateUrl: './training-activity.html',
  styleUrl: './training-activity.scss',
})
export class TrainingActivity {
  readonly training = input.required<Training>();

  protected readonly pastOnly = signal(false);
  protected readonly moments = computed(() => {
    const now = new Date().toISOString();
    const all = [
      { label: 'Due', at: this.training().dueAt },
      { label: 'Passed', at: this.training().passedAt },
    ]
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
