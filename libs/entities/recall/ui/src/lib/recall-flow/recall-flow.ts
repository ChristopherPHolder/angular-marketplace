import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  RECALL_STATUSES,
  Recall,
  nextRecallStatuses,
} from '@marketplace/entities/recall/model';

/** Every status one recall can have, where it is now and what may come next. */
@Component({
  selector: 'entity-recall-flow',
  imports: [TextPipe],
  templateUrl: './recall-flow.html',
  styleUrl: './recall-flow.scss',
})
export class RecallFlow {
  readonly recall = input.required<Recall>();

  protected readonly looking = linkedSignal(() => this.recall().status);
  protected readonly steps = computed(() => {
    const next = nextRecallStatuses(this.recall());
    return RECALL_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.recall().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextRecallStatuses({
      ...this.recall(),
      status: this.looking(),
    });
    return RECALL_STATUSES.filter(({ value }) => next.includes(value));
  });
}
