import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  STORAGE_PLACE_ZONE_OPTIONS,
  StoragePlace,
} from '@marketplace/entities/storage-place/model';

import { StoragePlaceTitlePipe } from '../storage-place-title-pipe';

/** All storage places as one table for paper, with sums below. */
@Component({
  selector: 'entity-storage-place-list-sheet',
  imports: [NumberPipe, StoragePlaceTitlePipe, TextPipe],
  templateUrl: './storage-place-list-sheet.html',
  styleUrl: './storage-place-list-sheet.scss',
})
export class StoragePlaceListSheet {
  readonly storagePlaces = input.required<readonly StoragePlace[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.storagePlaces();
    return {
      capacity: all.reduce((total, one) => total + (one.capacity ?? 0), 0),
      used: all.reduce((total, one) => total + (one.used ?? 0), 0),
      column: all.reduce((total, one) => total + (one.column ?? 0), 0),
      row: all.reduce((total, one) => total + (one.row ?? 0), 0),
    };
  });

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly STORAGE_PLACE_ZONE_OPTIONS = STORAGE_PLACE_ZONE_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
