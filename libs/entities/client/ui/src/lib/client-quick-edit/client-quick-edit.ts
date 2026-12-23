import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  CLIENT_PACKAGE_OPTIONS,
  Client,
} from '@marketplace/entities/client/model';

/** The few things about one client that change often, without its whole form. */
@Component({
  selector: 'entity-client-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './client-quick-edit.html',
  styleUrl: './client-quick-edit.scss',
})
export class ClientQuickEdit {
  readonly client = input.required<Client>();
  /** Only what was changed. */
  readonly saved = output<Partial<Client>>();

  private readonly start = computed(() => ({
    name: this.client().name ?? '',
    contactName: this.client().contactName ?? '',
    contactEmail: this.client().contactEmail ?? '',
    country: this.client().country ?? '',
    package: this.client().package ?? '',
    monthlyFee: this.client().monthlyFee?.amount ?? null,
    renewsAt: (this.client().renewsAt ?? '').slice(0, 10),
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly CLIENT_PACKAGE_OPTIONS = CLIENT_PACKAGE_OPTIONS;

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
      contactName: String(draft['contactName']),
      contactEmail: String(draft['contactEmail']),
      country: String(draft['country']),
      package: draft['package'] as Client['package'],
      monthlyFee: {
        amount: Number(draft['monthlyFee']),
        currency: this.client().monthlyFee?.currency ?? 'EUR',
      },
      renewsAt: String(draft['renewsAt']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
