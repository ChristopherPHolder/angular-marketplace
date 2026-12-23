import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { VENUE_KIND_OPTIONS, Venue } from '@marketplace/entities/venue/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { VenueTitlePipe } from '../venue-title-pipe';

/** Up to four halls next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-venue-comparison',
  imports: [DatePipe, MarketLink, NumberPipe, TextPipe, VenueTitlePipe],
  templateUrl: './venue-comparison.html',
  styleUrl: './venue-comparison.scss',
})
export class VenueComparison {
  readonly venues = input.required<readonly Venue[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.venues()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.venues().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    capacity: [...this.compared()].sort(
      (a, b) => (b.capacity ?? 0) - (a.capacity ?? 0),
    )[0]?.id,
  }));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof Venue): boolean {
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
  protected readonly VENUE_KIND_OPTIONS = VENUE_KIND_OPTIONS;
}
