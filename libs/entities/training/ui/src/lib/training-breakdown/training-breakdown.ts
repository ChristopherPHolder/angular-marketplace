import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  TRAINING_STATUSES,
  TRAINING_TOPIC_OPTIONS,
  Training,
} from '@marketplace/entities/training/model';

/** How many trainings there are of each kind and what they add up to. */
@Component({
  selector: 'entity-training-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './training-breakdown.html',
  styleUrl: './training-breakdown.scss',
})
export class TrainingBreakdown {
  readonly trainings = input.required<readonly Training[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'topic'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? TRAINING_STATUSES : TRAINING_TOPIC_OPTIONS;
    const all = this.trainings();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.hours ?? 0), 0),
      };
    });
  });
}
