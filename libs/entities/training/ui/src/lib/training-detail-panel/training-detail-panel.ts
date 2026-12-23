import { Component, input, signal } from '@angular/core';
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

/** Everything about one training beside a list, in groups that fold. */
@Component({
  selector: 'entity-training-detail-panel',
  imports: [DatePipe, NumberPipe, TextPipe, TrainingTitlePipe],
  templateUrl: './training-detail-panel.html',
  styleUrl: './training-detail-panel.scss',
})
export class TrainingDetailPanel {
  readonly training = input.required<Training>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly TRAINING_TOPIC_OPTIONS = TRAINING_TOPIC_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.training().id);
    this.copied.set(true);
  }
}
