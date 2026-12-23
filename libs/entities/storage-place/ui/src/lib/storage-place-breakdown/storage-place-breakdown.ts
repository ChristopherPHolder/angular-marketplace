import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  STORAGE_PLACE_STATUSES,
  STORAGE_PLACE_ZONE_OPTIONS,
  StoragePlace,
} from '@marketplace/entities/storage-place/model';

/** How many storage places there are of each kind and what they add up to. */
@Component({
  selector: 'entity-storage-place-breakdown',
  imports: [NumberPipe, TextPipe],
  templateUrl: './storage-place-breakdown.html',
  styleUrl: './storage-place-breakdown.scss',
})
export class StoragePlaceBreakdown {
  readonly storagePlaces = input.required<readonly StoragePlace[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'zone'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? STORAGE_PLACE_STATUSES : STORAGE_PLACE_ZONE_OPTIONS;
    const all = this.storagePlaces();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.capacity ?? 0), 0),
      };
    });
  });
}
