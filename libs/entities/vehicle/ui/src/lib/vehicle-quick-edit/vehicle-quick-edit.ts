import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  VEHICLE_KIND_OPTIONS,
  Vehicle,
} from '@marketplace/entities/vehicle/model';

/** The few things about one vehicle that change often, without its whole form. */
@Component({
  selector: 'entity-vehicle-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './vehicle-quick-edit.html',
  styleUrl: './vehicle-quick-edit.scss',
})
export class VehicleQuickEdit {
  readonly vehicle = input.required<Vehicle>();
  /** Only what was changed. */
  readonly saved = output<Partial<Vehicle>>();

  private readonly start = computed(() => ({
    name: this.vehicle().name ?? '',
    plate: this.vehicle().plate ?? '',
    kind: this.vehicle().kind ?? '',
    payload: this.vehicle().payload ?? null,
    kilometres: this.vehicle().kilometres ?? null,
    inspectionDueAt: (this.vehicle().inspectionDueAt ?? '').slice(0, 10),
    electric: this.vehicle().electric ?? false,
    note: this.vehicle().note ?? '',
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly VEHICLE_KIND_OPTIONS = VEHICLE_KIND_OPTIONS;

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
      name: String(draft['name']),
      plate: String(draft['plate']),
      kind: draft['kind'] as Vehicle['kind'],
      payload: Number(draft['payload']),
      kilometres: Number(draft['kilometres']),
      inspectionDueAt: String(draft['inspectionDueAt']),
      electric: Boolean(draft['electric']),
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
