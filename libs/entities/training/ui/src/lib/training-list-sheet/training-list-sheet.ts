import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  TRAINING_TOPIC_OPTIONS,
  Training,
} from '@marketplace/entities/training/model';

import { TrainingTitlePipe } from '../training-title-pipe';

/** All trainings as one table for paper, with sums below. */
@Component({
  selector: 'entity-training-list-sheet',
  imports: [DatePipe, NumberPipe, TextPipe, TrainingTitlePipe],
  templateUrl: './training-list-sheet.html',
  styleUrl: './training-list-sheet.scss',
})
export class TrainingListSheet {
  readonly trainings = input.required<readonly Training[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.trainings();
    return {
      hours: all.reduce((total, one) => total + (one.hours ?? 0), 0),
      validMonths: all.reduce(
        (total, one) => total + (one.validMonths ?? 0),
        0,
      ),
    };
  });

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly TRAINING_TOPIC_OPTIONS = TRAINING_TOPIC_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
