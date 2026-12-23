import { Component, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  TRAINING_TOPIC_OPTIONS,
  Training,
} from '@marketplace/entities/training/model';

import { TrainingLabel } from '../training-label/training-label';
import { TrainingTitlePipe } from '../training-title-pipe';

/** One training on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-training-print-sheet',
  imports: [DatePipe, NumberPipe, TextPipe, TrainingLabel, TrainingTitlePipe],
  templateUrl: './training-print-sheet.html',
  styleUrl: './training-print-sheet.scss',
})
export class TrainingPrintSheet {
  readonly training = input.required<Training>();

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
