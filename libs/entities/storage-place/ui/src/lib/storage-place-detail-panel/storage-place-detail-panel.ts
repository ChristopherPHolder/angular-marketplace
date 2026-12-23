import { Component, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  STORAGE_PLACE_ZONE_OPTIONS,
  StoragePlace,
} from '@marketplace/entities/storage-place/model';

import { StoragePlaceTitlePipe } from '../storage-place-title-pipe';

/** Everything about one storage place beside a list, in groups that fold. */
@Component({
  selector: 'entity-storage-place-detail-panel',
  imports: [NumberPipe, StoragePlaceTitlePipe, TextPipe],
  templateUrl: './storage-place-detail-panel.html',
  styleUrl: './storage-place-detail-panel.scss',
})
export class StoragePlaceDetailPanel {
  readonly storagePlace = input.required<StoragePlace>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly STORAGE_PLACE_ZONE_OPTIONS = STORAGE_PLACE_ZONE_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.storagePlace().id);
    this.copied.set(true);
  }
}
