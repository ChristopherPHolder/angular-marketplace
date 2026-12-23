import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  COLLECTION_STATUSES,
  Collection,
  nextCollectionStatuses,
} from '@marketplace/entities/collection/model';

/** Every status one collection can have, where it is now and what may come next. */
@Component({
  selector: 'entity-collection-flow',
  imports: [TextPipe],
  templateUrl: './collection-flow.html',
  styleUrl: './collection-flow.scss',
})
export class CollectionFlow {
  readonly collection = input.required<Collection>();

  protected readonly looking = linkedSignal(() => this.collection().status);
  protected readonly steps = computed(() => {
    const next = nextCollectionStatuses(this.collection());
    return COLLECTION_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.collection().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextCollectionStatuses({
      ...this.collection(),
      status: this.looking(),
    });
    return COLLECTION_STATUSES.filter(({ value }) => next.includes(value));
  });
}
