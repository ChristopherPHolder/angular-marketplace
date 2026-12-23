import { Component, computed, inject, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
  TimePipe,
} from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { VenueEvent } from '@marketplace/entities/venue-event/model';
import { VenueEventLabel } from '@marketplace/entities/venue-event/ui';
import { HallPlan } from '@marketplace/toolkit/hall-plan';
import {
  placesWithoutPrice,
  zoneColor,
  zoneNumbers,
} from '@marketplace/venues/events/util';

/** What an event charges, how the places are shared out, and what a full house brings. */
@Component({
  selector: 'venues-price-line',
  imports: [
    CardLink,
    Icon,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
    TimePipe,
    VenueEventLabel,
  ],
  template: `
    <div class="what">
      <a
        dsCardLink
        [coreMarketLink]="'venues/price-plans/price-plan-editor/' + event().id"
        >{{ event().title }}</a
      >
      <span
        >{{ event().startsAt | time: 'with-day' }} ·
        {{ event().venueName }}</span
      >
    </div>
    <entity-venue-event-label [venueEvent]="event()" />
    @if (range(); as range) {
      <div class="shares" aria-hidden="true">
        @for (zone of zones(); track zone.zone.id) {
          <i
            [style.flex-grow]="zone.places"
            [style.background]="zone.color"
          ></i>
        }
      </div>
      <span>{{ range }}</span>
      @if (full(); as full) {
        <span class="full"
          >{{ 'Sold out' | text }} <strong>{{ full | money }}</strong></span
        >
      }
    }
    @if (warning(); as warning) {
      <span class="warning">
        <ds-icon name="warning" [size]="16" />
        {{ warning | text: { count: (withoutPrice() | number) } }}
      </span>
    }
  `,
  styleUrl: './price-line.scss',
})
export class PriceLine {
  readonly event = input.required<VenueEvent>();
  /** Without it, nobody knows how many places there are. */
  readonly plan = input<HallPlan>();

  private readonly texts = inject(Texts);
  protected readonly zones = computed(() => {
    const plan = this.plan();
    return (plan ? zoneNumbers(plan, this.event()) : [])
      .filter(({ places }) => places)
      .map((numbers) => ({ ...numbers, color: zoneColor(numbers.zone) }));
  });
  protected readonly range = computed(() => {
    const prices = this.event()
      .zones.map(({ price }) => price)
      .sort((one, other) => one.amount - other.amount);
    const [lowest, highest] = [prices.at(0), prices.at(-1)];
    if (!lowest || !highest) return undefined;
    return lowest.amount === highest.amount
      ? this.texts.money(lowest)
      : this.texts.text('{from} to {to}', {
          from: this.texts.money(lowest),
          to: this.texts.money(highest),
        });
  });
  protected readonly full = computed(() => {
    const [first] = this.zones();
    return (
      first && {
        ...first.zone.price,
        amount: this.zones().reduce((sum, { full }) => sum + full, 0),
      }
    );
  });
  protected readonly withoutPrice = computed(() => {
    const plan = this.plan();
    return plan ? placesWithoutPrice(plan, this.event()) : 0;
  });
  protected readonly warning = computed(() => {
    if (!this.event().zones.length) return 'No prices yet';
    return this.withoutPrice() ? 'Places without a price: {count}' : undefined;
  });
}
