import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  PAYOUT_SPEED_OPTIONS,
  Payout,
} from '@marketplace/entities/payout/model';

/** The few things about one payout that change often, without its whole form. */
@Component({
  selector: 'entity-payout-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './payout-quick-edit.html',
  styleUrl: './payout-quick-edit.scss',
})
export class PayoutQuickEdit {
  readonly payout = input.required<Payout>();
  /** Only what was changed. */
  readonly saved = output<Partial<Payout>>();

  private readonly start = computed(() => ({
    gross: this.payout().gross?.amount ?? null,
    accountText: this.payout().accountText ?? '',
    speed: this.payout().speed ?? '',
    from: (this.payout().from ?? '').slice(0, 10),
    to: (this.payout().to ?? '').slice(0, 10),
    arrivesAt: (this.payout().arrivesAt ?? '').slice(0, 10),
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly PAYOUT_SPEED_OPTIONS = PAYOUT_SPEED_OPTIONS;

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
      gross: {
        amount: Number(draft['gross']),
        currency: this.payout().gross?.currency ?? 'EUR',
      },
      accountText: String(draft['accountText']),
      speed: draft['speed'] as Payout['speed'],
      from: String(draft['from']),
      to: String(draft['to']),
      arrivesAt: String(draft['arrivesAt']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
