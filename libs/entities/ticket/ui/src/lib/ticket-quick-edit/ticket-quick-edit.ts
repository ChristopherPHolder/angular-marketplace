import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  TICKET_CHANNEL_OPTIONS,
  Ticket,
} from '@marketplace/entities/ticket/model';

/** The few things about one ticket that change often, without its whole form. */
@Component({
  selector: 'entity-ticket-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './ticket-quick-edit.html',
  styleUrl: './ticket-quick-edit.scss',
})
export class TicketQuickEdit {
  readonly ticket = input.required<Ticket>();
  /** Only what was changed. */
  readonly saved = output<Partial<Ticket>>();

  private readonly start = computed(() => ({
    placeId: this.ticket().placeId ?? '',
    holderName: this.ticket().holderName ?? '',
    channel: this.ticket().channel ?? '',
    askingPrice: this.ticket().askingPrice?.amount ?? null,
    needsProof: this.ticket().needsProof ?? false,
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly TICKET_CHANNEL_OPTIONS = TICKET_CHANNEL_OPTIONS;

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
      placeId: String(draft['placeId']),
      holderName: String(draft['holderName']),
      channel: draft['channel'] as Ticket['channel'],
      askingPrice: {
        amount: Number(draft['askingPrice']),
        currency: this.ticket().askingPrice?.currency ?? 'EUR',
      },
      needsProof: Boolean(draft['needsProof']),
    };
    const changed = this.changed();
    this.saved.emit(
      Object.fromEntries(
        Object.entries(all).filter(([key]) => changed.includes(key)),
      ),
    );
  }
}
