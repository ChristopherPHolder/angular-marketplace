import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  STORAGE_PLACE_ZONE_OPTIONS,
  StoragePlace,
} from '@marketplace/entities/storage-place/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { StoragePlaceTitlePipe } from '../storage-place-title-pipe';

/** Up to four storage places next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-storage-place-comparison',
  imports: [MarketLink, NumberPipe, StoragePlaceTitlePipe, TextPipe],
  templateUrl: './storage-place-comparison.html',
  styleUrl: './storage-place-comparison.scss',
})
export class StoragePlaceComparison {
  readonly storagePlaces = input.required<readonly StoragePlace[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.storagePlaces()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.storagePlaces().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    capacity: [...this.compared()].sort(
      (a, b) => (b.capacity ?? 0) - (a.capacity ?? 0),
    )[0]?.id,
    used: [...this.compared()].sort((a, b) => (b.used ?? 0) - (a.used ?? 0))[0]
      ?.id,
    column: [...this.compared()].sort(
      (a, b) => (b.column ?? 0) - (a.column ?? 0),
    )[0]?.id,
    row: [...this.compared()].sort((a, b) => (b.row ?? 0) - (a.row ?? 0))[0]
      ?.id,
  }));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof StoragePlace): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly STORAGE_PLACE_ZONE_OPTIONS = STORAGE_PLACE_ZONE_OPTIONS;
}
