import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  STORAGE_PLACE_STATUSES,
  StoragePlace,
  storagePlaceOption,
} from '@marketplace/entities/storage-place/model';

/** Where it stands, in a word and a color: in use, blocked, closed. */
@Component({
  selector: 'entity-storage-place-label',
  imports: [Badge, TextPipe],
  templateUrl: './storage-place-label.html',
  styleUrl: './storage-place-label.scss',
})
export class StoragePlaceLabel {
  readonly storagePlace = input.required<StoragePlace>();

  protected readonly status = computed(() =>
    storagePlaceOption(STORAGE_PLACE_STATUSES, this.storagePlace().status),
  );
}
