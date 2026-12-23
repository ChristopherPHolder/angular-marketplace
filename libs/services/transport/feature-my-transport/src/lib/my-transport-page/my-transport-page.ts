import { Component, computed, inject, signal } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import {
  PageHeading,
  PageLayout,
  PageSection,
  Slot,
} from '@marketplace/core/layout/ui';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Button } from '@marketplace/design-system/button';
import { LoadingState, Skeleton } from '@marketplace/design-system/skeleton';
import {
  Timeline,
  TimelineItem,
  TimelineState,
} from '@marketplace/design-system/timeline';
import { TransportStore } from '@marketplace/services/transport/data-access';
import { RouteMap } from '@marketplace/services/transport/ui';
import { carriageDays, readPlace } from '@marketplace/services/transport/util';
import { Day, toDay } from '@marketplace/toolkit/dates';
import { Bounds } from '@marketplace/toolkit/geometry';

/** Something on its way: which days, which way, and what to have ready. */
@Component({
  selector: 'services-my-transport-page',
  imports: [
    Button,
    DatePipe,
    LoadFailure,
    LoadingState,
    MarketLink,
    MoneyPipe,
    PageHeading,
    PageLayout,
    PageSection,
    RouteMap,
    Skeleton,
    Slot,
    TextPipe,
    Timeline,
    TimelineItem,
  ],
  templateUrl: './my-transport-page.html',
  styleUrl: './my-transport-page.scss',
})
export class MyTransportPage {
  private readonly store = inject(TransportStore);
  private readonly today = toDay(new Date());

  protected readonly found = this.store.offer(injectRouteId());
  protected readonly offer = computed(() =>
    this.found.hasValue() ? this.found.value() : undefined,
  );
  protected readonly file = this.store.file(() =>
    this.offer()?.status === 'accepted' ? this.offer()?.id : undefined,
  );
  private readonly choice = computed(() =>
    this.file.hasValue() ? this.file.value()?.choice : undefined,
  );

  protected readonly way = computed(() => {
    const choice = this.choice();
    const from = readPlace(choice?.from ?? '');
    const to = readPlace(choice?.to ?? '');
    return from && to ? { from, to } : undefined;
  });
  protected readonly steps = computed(() => {
    const [choice, offer] = [this.choice(), this.offer()];
    if (!choice || !offer) return [];
    const booked = offer.createdAt.slice(0, 10);
    const { from, to } = carriageDays(
      { service: choice.service, day: choice.day || undefined },
      booked,
    );
    const call = 'The driver calls half an hour before.';
    const steps =
      from === to
        ? [{ heading: 'Picked up and brought to you', day: from, text: call }]
        : [
            {
              heading: 'Picked up, from this day on',
              day: from,
              text: 'You hear the day before when exactly.',
            },
            {
              heading: 'With you, on this day at the latest',
              day: to,
              text: call,
            },
          ];
    return [
      { heading: 'Booked', day: booked, text: offer.provider },
      ...steps,
    ].map((step) => ({ ...step, state: this.stateOf(step.day) }));
  });
  protected readonly preparations = computed(() => {
    const choice = this.choice();
    return [
      choice?.canRoll
        ? 'Have the key and the papers ready.'
        : 'Pack what can break, and empty the drawers.',
      choice?.hasStairs
        ? 'Keep the stairs free, and measure the doors.'
        : 'Keep a place free in front of the door.',
      'Take pictures before it goes. They help if something breaks.',
      'Somebody has to sign at both ends.',
    ];
  });

  protected readonly area = signal<Bounds | undefined>(undefined);
  private readonly shapes = this.store.ground(this.area);
  protected readonly ground = computed(() =>
    this.shapes.hasValue() ? (this.shapes.value() ?? []) : [],
  );

  constructor() {
    describePage(() => ({
      title: this.offer()?.title ?? 'My transport',
      description: 'Which days, which way, and what to have ready.',
      isPrivate: true,
    }));
  }

  private stateOf(day: Day): TimelineState {
    if (day === this.today) return 'current';
    return day < this.today ? 'done' : 'upcoming';
  }

  protected reload(): void {
    this.found.reload();
    this.file.reload();
  }
}
