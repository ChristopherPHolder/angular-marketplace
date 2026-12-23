import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Store } from '@marketplace/entities/store/model';

/** The few things about one store that change often, without its whole form. */
@Component({
  selector: 'entity-store-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './store-quick-edit.html',
  styleUrl: './store-quick-edit.scss',
})
export class StoreQuickEdit {
  readonly store = input.required<Store>();
  /** Only what was changed. */
  readonly saved = output<Partial<Store>>();

  private readonly start = computed(() => ({
    name: this.store().name ?? '',
    street: this.store().street ?? '',
    postalCode: this.store().postalCode ?? '',
    city: this.store().city ?? '',
    country: this.store().country ?? '',
    phone: this.store().phone ?? '',
    timeZone: this.store().timeZone ?? '',
    area: this.store().area ?? null,
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });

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
      street: String(draft['street']),
      postalCode: String(draft['postalCode']),
      city: String(draft['city']),
      country: String(draft['country']),
      phone: String(draft['phone']),
      timeZone: String(draft['timeZone']),
      area: Number(draft['area']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
