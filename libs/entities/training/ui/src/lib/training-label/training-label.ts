import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  TRAINING_STATUSES,
  Training,
  trainingOption,
} from '@marketplace/entities/training/model';

/** Where it stands, in a word and a color: to do, booked, passed. */
@Component({
  selector: 'entity-training-label',
  imports: [Badge, TextPipe],
  templateUrl: './training-label.html',
  styleUrl: './training-label.scss',
})
export class TrainingLabel {
  readonly training = input.required<Training>();

  protected readonly status = computed(() =>
    trainingOption(TRAINING_STATUSES, this.training().status),
  );
}
