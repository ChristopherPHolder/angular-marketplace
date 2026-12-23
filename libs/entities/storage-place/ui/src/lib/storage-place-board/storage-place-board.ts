import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  STORAGE_PLACE_STATUSES,
  STORAGE_PLACE_ZONE_OPTIONS,
  StoragePlace,
} from '@marketplace/entities/storage-place/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { StoragePlaceTitlePipe } from '../storage-place-title-pipe';

/** Storage places in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-storage-place-board',
  imports: [MarketLink, NumberPipe, StoragePlaceTitlePipe, TextPipe],
  templateUrl: './storage-place-board.html',
  styleUrl: './storage-place-board.scss',
})
export class StoragePlaceBoard {
  readonly storagePlaces = input.required<readonly StoragePlace[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    STORAGE_PLACE_STATUSES.map((status) => {
      const all = this.storagePlaces().filter(
        (one) => one.status === status.value,
      );
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.capacity ?? 0), 0),
      };
    }),
  );

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly STORAGE_PLACE_ZONE_OPTIONS = STORAGE_PLACE_ZONE_OPTIONS;
}
