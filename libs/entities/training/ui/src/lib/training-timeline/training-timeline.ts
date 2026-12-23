import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  TRAINING_TOPIC_OPTIONS,
  Training,
} from '@marketplace/entities/training/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { TrainingTitlePipe } from '../training-title-pipe';

/** Trainings in the order of due, month by month. */
@Component({
  selector: 'entity-training-timeline',
  imports: [DatePipe, MarketLink, NumberPipe, TextPipe, TrainingTitlePipe],
  templateUrl: './training-timeline.html',
  styleUrl: './training-timeline.scss',
})
export class TrainingTimeline {
  readonly trainings = input.required<readonly Training[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.trainings()
      .filter((one) => one.dueAt)
      .sort((a, b) => (a.dueAt ?? '').localeCompare(b.dueAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Training[]>();
    for (const one of dated) {
      const month = (one.dueAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly TRAINING_TOPIC_OPTIONS = TRAINING_TOPIC_OPTIONS;
}
