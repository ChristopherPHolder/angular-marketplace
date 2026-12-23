import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  VENUE_EVENT_KIND_OPTIONS,
  VenueEvent,
} from '@marketplace/entities/venue-event/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { VenueEventTitlePipe } from '../venue-event-title-pipe';

/** Up to four events next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-venue-event-comparison',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
    VenueEventTitlePipe,
  ],
  templateUrl: './venue-event-comparison.html',
  styleUrl: './venue-event-comparison.scss',
})
export class VenueEventComparison {
  readonly venueEvents = input.required<readonly VenueEvent[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.venueEvents()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.venueEvents().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    revenue: [...this.compared()].sort(
      (a, b) => (b.revenue?.amount ?? 0) - (a.revenue?.amount ?? 0),
    )[0]?.id,
    fromAge: [...this.compared()].sort(
      (a, b) => (b.fromAge ?? 0) - (a.fromAge ?? 0),
    )[0]?.id,
    ticketsEach: [...this.compared()].sort(
      (a, b) => (b.ticketsEach ?? 0) - (a.ticketsEach ?? 0),
    )[0]?.id,
    resaleLimit: [...this.compared()].sort(
      (a, b) => (b.resaleLimit ?? 0) - (a.resaleLimit ?? 0),
    )[0]?.id,
    capacity: [...this.compared()].sort(
      (a, b) => (b.capacity ?? 0) - (a.capacity ?? 0),
    )[0]?.id,
    sold: [...this.compared()].sort((a, b) => (b.sold ?? 0) - (a.sold ?? 0))[0]
      ?.id,
  }));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof VenueEvent): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly VENUE_EVENT_KIND_OPTIONS = VENUE_EVENT_KIND_OPTIONS;
}
