import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { StoragePlace } from '@marketplace/entities/storage-place/model';

/** The numbers of all storage places together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-storage-place-figures',
  imports: [NumberPipe, TextPipe],
  templateUrl: './storage-place-figures.html',
  styleUrl: './storage-place-figures.scss',
})
export class StoragePlaceFigures {
  readonly storagePlaces = input.required<readonly StoragePlace[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly capacity = computed(() =>
    this.figure(
      this.storagePlaces().map((one) => one.capacity),
      undefined,
    ),
  );
  protected readonly used = computed(() =>
    this.figure(
      this.storagePlaces().map((one) => one.used),
      undefined,
    ),
  );
  protected readonly column = computed(() =>
    this.figure(
      this.storagePlaces().map((one) => one.column),
      undefined,
    ),
  );
  protected readonly row = computed(() =>
    this.figure(
      this.storagePlaces().map((one) => one.row),
      undefined,
    ),
  );

  private figure(
    values: readonly (number | undefined)[],
    currency: string | undefined,
  ) {
    const known = values
      .filter((value) => value !== undefined)
      .sort((a, b) => a - b);
    if (!known.length) return undefined;
    return {
      lowest: known[0],
      highest: known[known.length - 1],
      middle: known[Math.floor(known.length / 2)],
      sum: known.reduce((total, value) => total + value, 0),
      currency,
    };
  }
}
