import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Market } from '@marketplace/entities/market/model';

/** The few things about one market that change often, without its whole form. */
@Component({
  selector: 'entity-market-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './market-quick-edit.html',
  styleUrl: './market-quick-edit.scss',
})
export class MarketQuickEdit {
  readonly market = input.required<Market>();
  /** Only what was changed. */
  readonly saved = output<Partial<Market>>();

  private readonly start = computed(() => ({
    name: this.market().name ?? '',
    address: this.market().address ?? '',
    claim: this.market().claim ?? '',
    country: this.market().country ?? '',
    language: this.market().language ?? '',
    currency: this.market().currency ?? '',
    blueprint: this.market().blueprint ?? '',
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
      address: String(draft['address']),
      claim: String(draft['claim']),
      country: String(draft['country']),
      language: String(draft['language']),
      currency: String(draft['currency']),
      blueprint: String(draft['blueprint']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
