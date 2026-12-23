import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  CONTRACT_KIND_OPTIONS,
  Contract,
} from '@marketplace/entities/contract/model';

/** The few things about one contract that change often, without its whole form. */
@Component({
  selector: 'entity-contract-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './contract-quick-edit.html',
  styleUrl: './contract-quick-edit.scss',
})
export class ContractQuickEdit {
  readonly contract = input.required<Contract>();
  /** Only what was changed. */
  readonly saved = output<Partial<Contract>>();

  private readonly start = computed(() => ({
    title: this.contract().title ?? '',
    kind: this.contract().kind ?? '',
    value: this.contract().value?.amount ?? null,
    startsAt: (this.contract().startsAt ?? '').slice(0, 10),
    endsAt: (this.contract().endsAt ?? '').slice(0, 10),
    noticeDays: this.contract().noticeDays ?? null,
    renews: this.contract().renews ?? false,
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly CONTRACT_KIND_OPTIONS = CONTRACT_KIND_OPTIONS;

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
      title: String(draft['title']),
      kind: draft['kind'] as Contract['kind'],
      value: {
        amount: Number(draft['value']),
        currency: this.contract().value?.currency ?? 'EUR',
      },
      startsAt: String(draft['startsAt']),
      endsAt: String(draft['endsAt']),
      noticeDays: Number(draft['noticeDays']),
      renews: Boolean(draft['renews']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
