import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  STORAGE_PLACE_ZONE_OPTIONS,
  StoragePlace,
} from '@marketplace/entities/storage-place/model';

/** The few things about one storage place that change often, without its whole form. */
@Component({
  selector: 'entity-storage-place-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './storage-place-quick-edit.html',
  styleUrl: './storage-place-quick-edit.scss',
})
export class StoragePlaceQuickEdit {
  readonly storagePlace = input.required<StoragePlace>();
  /** Only what was changed. */
  readonly saved = output<Partial<StoragePlace>>();

  private readonly start = computed(() => ({
    code: this.storagePlace().code ?? '',
    zone: this.storagePlace().zone ?? '',
    capacity: this.storagePlace().capacity ?? null,
    column: this.storagePlace().column ?? null,
    row: this.storagePlace().row ?? null,
    note: this.storagePlace().note ?? '',
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly STORAGE_PLACE_ZONE_OPTIONS = STORAGE_PLACE_ZONE_OPTIONS;

  protected set(field: string, value: unknown): void {
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }

  protected reset(): void {
    this.draft.set({ ...this.start() });
  }

  protected save(event: Event): void {
    event.preventDefault();
    const draft = this.draft();
    const all = {
      code: String(draft['code']),
      zone: draft['zone'] as StoragePlace['zone'],
      capacity: Number(draft['capacity']),
      column: Number(draft['column']),
      row: Number(draft['row']),
      note: String(draft['note']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
