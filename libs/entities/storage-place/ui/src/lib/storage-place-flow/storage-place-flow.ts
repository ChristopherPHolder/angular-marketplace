import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  STORAGE_PLACE_STATUSES,
  StoragePlace,
  nextStoragePlaceStatuses,
} from '@marketplace/entities/storage-place/model';

/** Every status one storage place can have, where it is now and what may come next. */
@Component({
  selector: 'entity-storage-place-flow',
  imports: [TextPipe],
  templateUrl: './storage-place-flow.html',
  styleUrl: './storage-place-flow.scss',
})
export class StoragePlaceFlow {
  readonly storagePlace = input.required<StoragePlace>();

  protected readonly looking = linkedSignal(() => this.storagePlace().status);
  protected readonly steps = computed(() => {
    const next = nextStoragePlaceStatuses(this.storagePlace());
    return STORAGE_PLACE_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.storagePlace().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextStoragePlaceStatuses({
      ...this.storagePlace(),
      status: this.looking(),
    });
    return STORAGE_PLACE_STATUSES.filter(({ value }) => next.includes(value));
  });
}
