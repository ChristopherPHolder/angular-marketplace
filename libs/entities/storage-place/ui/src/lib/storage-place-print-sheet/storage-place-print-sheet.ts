import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  STORAGE_PLACE_ZONE_OPTIONS,
  StoragePlace,
} from '@marketplace/entities/storage-place/model';

import { StoragePlaceLabel } from '../storage-place-label/storage-place-label';
import { StoragePlaceTitlePipe } from '../storage-place-title-pipe';

/** One storage place on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-storage-place-print-sheet',
  imports: [NumberPipe, StoragePlaceLabel, StoragePlaceTitlePipe, TextPipe],
  templateUrl: './storage-place-print-sheet.html',
  styleUrl: './storage-place-print-sheet.scss',
})
export class StoragePlacePrintSheet {
  readonly storagePlace = input.required<StoragePlace>();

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
