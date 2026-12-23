import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  TRAINING_STATUSES,
  TRAINING_TOPIC_OPTIONS,
  Training,
} from '@marketplace/entities/training/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { TrainingTitlePipe } from '../training-title-pipe';

/** Trainings in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-training-board',
  imports: [DatePipe, MarketLink, NumberPipe, TextPipe, TrainingTitlePipe],
  templateUrl: './training-board.html',
  styleUrl: './training-board.scss',
})
export class TrainingBoard {
  readonly trainings = input.required<readonly Training[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    TRAINING_STATUSES.map((status) => {
      const all = this.trainings().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.hours ?? 0), 0),
      };
    }),
  );

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly TRAINING_TOPIC_OPTIONS = TRAINING_TOPIC_OPTIONS;
}
