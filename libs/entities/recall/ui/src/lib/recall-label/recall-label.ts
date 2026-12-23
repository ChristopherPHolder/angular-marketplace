import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  RECALL_STATUSES,
  Recall,
  recallOption,
} from '@marketplace/entities/recall/model';

/** Where it stands, in a word and a color: draft, running, done, cancelled. */
@Component({
  selector: 'entity-recall-label',
  imports: [Badge, TextPipe],
  templateUrl: './recall-label.html',
  styleUrl: './recall-label.scss',
})
export class RecallLabel {
  readonly recall = input.required<Recall>();

  protected readonly status = computed(() =>
    recallOption(RECALL_STATUSES, this.recall().status),
  );
}
