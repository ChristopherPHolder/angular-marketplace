import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Meter } from '@marketplace/design-system/meter';
import {
  StoragePlace,
  freeSpace,
} from '@marketplace/entities/storage-place/model';

/** What people look for in a storage place. Every larger view has it in it. */
@Component({
  selector: 'entity-storage-place-highlight',
  imports: [Meter, TextPipe],
  templateUrl: './storage-place-highlight.html',
  styleUrl: './storage-place-highlight.scss',
})
export class StoragePlaceHighlight {
  readonly storagePlace = input.required<StoragePlace>();

  protected readonly free = computed(() => freeSpace(this.storagePlace()));
}
