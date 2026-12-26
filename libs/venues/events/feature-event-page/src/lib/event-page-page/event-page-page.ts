import { Component, computed, inject, signal } from '@angular/core';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { FormValues } from '@marketplace/core/forms/util';
import { KindLabel } from '@marketplace/core/kinds/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe, TimePipe } from '@marketplace/core/localization/ui';
import { Modules } from '@marketplace/core/modules/util';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Dialog } from '@marketplace/design-system/dialog';
import { Icon } from '@marketplace/design-system/icon';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { VENUE_EVENT_KIND } from '@marketplace/entities/venue-event/model';
import { EventsStore } from '@marketplace/venues/events/data-access';
import { EventFacts, EventFactsValue } from '@marketplace/venues/events/ui';
import { EventSales } from '../event-sales/event-sales';
import { EventStatus } from '../event-status/event-status';
import { EventSteps } from '../event-steps/event-steps';

/** Where the work for an event is done. Only what this market has. */
const PLACES = [
  { module: 'venues/price-plans', page: 'price-plan-editor', label: 'Prices' },
  { module: 'venues/holds', page: 'hold-places', label: 'Held places' },
  {
    module: 'venues/box-office',
    page: 'sell-at-the-door',
    label: 'Sell at the door',
  },
];

/** One event: how it sells, what is still to do, and where to do it. */
@Component({
  selector: 'venues-event-page-page',
  imports: [
    Alert,
    Button,
    Dialog,
    EventFacts,
    EventSales,
    EventStatus,
    EventSteps,
    Icon,
    KindLabel,
    LoadFailure,
    MarketLink,
    PageHeading,
    PageLayout,
    Skeleton,
    Slot,
    TextPipe,
    TimePipe,
  ],
  templateUrl: './event-page-page.html',
  styleUrl: './event-page-page.scss',
})
export class EventPagePage {
  protected readonly venueEventKind = VENUE_EVENT_KIND;
  protected readonly id = injectRouteId();
  private readonly store = inject(EventsStore);
  private readonly modules = inject(Modules);
  private readonly permissions = inject(Permissions);

  protected readonly event = this.store.one(this.id);
  protected readonly hall = this.store.hall(() =>
    this.event.hasValue() ? this.event.value().venueId : undefined,
  );
  protected readonly tickets = this.store.ticketsOf(this.id);
  protected readonly plan = computed(() =>
    this.hall.hasValue() ? this.hall.value().plan : undefined,
  );
  protected readonly canManage = computed(() =>
    this.permissions.can('venues.events.manage'),
  );
  protected readonly places = computed(() =>
    PLACES.filter(
      ({ module }) =>
        this.modules.isOn(module) &&
        this.permissions.can(`${module.replace('/', '.')}.view`),
    ),
  );
  protected readonly hasHalls = computed(() =>
    this.modules.isOn('venues/halls'),
  );

  protected readonly isEditing = signal(false);
  protected readonly typed = signal<FormValues>({});
  protected readonly saving = new Attempt();
  /** Only somebody who changes something has to know what else is planned. */
  protected readonly halls = this.store.openHalls();
  protected readonly others = this.store.around(() => {
    if (!this.isEditing() || !this.event.hasValue()) return undefined;
    const { venueId, startsAt } = this.event.value();
    const typed = this.typed();
    return {
      venueId: String(typed['venueId'] || venueId),
      day: String(typed['day'] || startsAt.slice(0, 10)),
    };
  });

  constructor() {
    describePage(() => ({
      title: this.event.hasValue() ? this.event.value().title : 'Event',
      description: 'How it sells, and what is still to do.',
      isPrivate: true,
    }));
  }

  protected edit(): void {
    this.typed.set({});
    this.isEditing.set(true);
  }

  protected async save(facts: EventFactsValue): Promise<void> {
    const isSaved = await this.saving.run(() =>
      this.store.change(this.id(), facts),
    );
    if (isSaved) this.isEditing.set(false);
  }
}
