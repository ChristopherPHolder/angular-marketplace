import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  Training,
  isTrainingLapsed,
} from '@marketplace/entities/training/model';

/** What people look for in a training. `<core-kind-highlight>` styles it. */
@Component({
  selector: 'entity-training-highlight',
  imports: [Badge, TextPipe],
  templateUrl: './training-highlight.html',
})
export class TrainingHighlight {
  readonly training = input.required<Training>();

  protected readonly lapsed = computed(() => isTrainingLapsed(this.training()));
}
