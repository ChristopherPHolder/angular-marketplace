import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Carrier } from '@marketplace/entities/carrier/model';

/** The few things about one carrier that change often, without its whole form. */
@Component({
  selector: 'entity-carrier-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './carrier-quick-edit.html',
  styleUrl: './carrier-quick-edit.scss',
})
export class CarrierQuickEdit {
  readonly carrier = input.required<Carrier>();
  /** Only what was changed. */
  readonly saved = output<Partial<Carrier>>();

  private readonly start = computed(() => ({
    name: this.carrier().name ?? '',
    code: this.carrier().code ?? '',
    maxWeight: this.carrier().maxWeight ?? null,
    tracking: this.carrier().tracking ?? false,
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
      code: String(draft['code']),
      maxWeight: Number(draft['maxWeight']),
      tracking: Boolean(draft['tracking']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
