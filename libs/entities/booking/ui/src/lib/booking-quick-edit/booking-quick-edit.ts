import {
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import {
  BOOKING_KIND_OPTIONS,
  Booking,
} from '@marketplace/entities/booking/model';

/** The few things about one booking that change often, without its whole form. */
@Component({
  selector: 'entity-booking-quick-edit',
  imports: [NumberPipe, TextPipe],
  templateUrl: './booking-quick-edit.html',
  styleUrl: './booking-quick-edit.scss',
})
export class BookingQuickEdit {
  readonly booking = input.required<Booking>();
  /** Only what was changed. */
  readonly saved = output<Partial<Booking>>();

  private readonly start = computed(() => ({
    kind: this.booking().kind ?? '',
    startsAt: (this.booking().startsAt ?? '').slice(0, 10),
    endsAt: (this.booking().endsAt ?? '').slice(0, 10),
    people: this.booking().people ?? null,
    total: this.booking().total?.amount ?? null,
    deposit: this.booking().deposit?.amount ?? null,
    place: this.booking().place ?? '',
    note: this.booking().note ?? '',
  }));
  protected readonly draft = linkedSignal<Record<string, unknown>>(() => ({
    ...this.start(),
  }));
  protected readonly changed = computed(() => {
    const start: Record<string, unknown> = this.start();
    return Object.keys(start).filter((key) => this.draft()[key] !== start[key]);
  });
  protected readonly BOOKING_KIND_OPTIONS = BOOKING_KIND_OPTIONS;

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
      kind: draft['kind'] as Booking['kind'],
      startsAt: String(draft['startsAt']),
      endsAt: String(draft['endsAt']),
      people: Number(draft['people']),
      total: {
        amount: Number(draft['total']),
        currency: this.booking().total?.currency ?? 'EUR',
      },
      deposit: {
        amount: Number(draft['deposit']),
        currency: this.booking().deposit?.currency ?? 'EUR',
      },
      place: String(draft['place']),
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
