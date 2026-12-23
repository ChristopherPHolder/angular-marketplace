import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { ApiError } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { PageClock } from '@marketplace/core/layout/util';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
  TimePipe,
} from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import type { PlaceState } from '@marketplace/design-system/hall-plan';
import { Skeleton } from '@marketplace/design-system/skeleton';
import type {
  Ticket,
  TicketPaidWith,
} from '@marketplace/entities/ticket/model';
import { isOnSale } from '@marketplace/entities/venue-event/model';
import { EMPTY_HALL, groupFinder } from '@marketplace/toolkit/hall-plan';
import { sumMoney } from '@marketplace/toolkit/money';
import { Counter, DeskStore } from '@marketplace/venues/box-office/data-access';
import {
  PlaceWish,
  basketLines,
  bestPlaces,
  placesToHold,
  withoutGone,
} from '@marketplace/venues/box-office/util';
import { EventsStore } from '@marketplace/venues/events/data-access';
import { zoneColor } from '@marketplace/venues/events/util';
import { HallTexts, PlaceChooser } from '@marketplace/venues/halls/ui';
import { BestPlacesForm } from '../best-places-form/best-places-form';
import { DeskBasket } from '../desk-basket/desk-basket';
import { DeskPayment } from '../desk-payment/desk-payment';
import { SoldTickets } from '../sold-tickets/sold-tickets';

const TOO_LATE =
  'These places were kept for too long. Everybody can buy them again.';

const NOT_ON_SALE = 'Nobody can buy tickets for this right now.';

/** Sells places to somebody who stands there: choose, take the money, hand over the tickets. */
@Component({
  selector: 'venues-sell-at-the-door-page',
  imports: [
    Alert,
    BestPlacesForm,
    Button,
    DeskBasket,
    DeskPayment,
    LoadFailure,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    PageHeading,
    PageLayout,
    PlaceChooser,
    Skeleton,
    Slot,
    SoldTickets,
    TextPipe,
    TimePipe,
  ],
  templateUrl: './sell-at-the-door-page.html',
  styleUrl: './sell-at-the-door-page.scss',
})
export class SellAtTheDoorPage {
  protected readonly id = injectRouteId();
  private readonly events = inject(EventsStore);
  private readonly store = inject(DeskStore);
  private readonly permissions = inject(Permissions);
  private readonly texts = inject(Texts);
  private readonly hallTexts = inject(HallTexts);
  private readonly market = inject(MarketStore);
  private readonly clock = inject(PageClock);

  protected readonly event = this.events.one(this.id);
  protected readonly hall = this.events.hall(() =>
    this.event.hasValue() ? this.event.value().venueId : undefined,
  );
  private readonly shown = computed(() =>
    this.event.hasValue() ? this.event.value() : undefined,
  );
  protected readonly plan = computed(() =>
    this.hall.hasValue() ? this.hall.value().plan : EMPTY_HALL,
  );
  protected readonly zones = computed(() => this.shown()?.zones ?? []);
  protected readonly currency = computed(
    () => this.market.configuration().currency,
  );
  protected readonly canSell = computed(() => {
    const event = this.shown();
    return (
      event !== undefined &&
      isOnSale(event, new Date(this.clock.now())) &&
      this.permissions.can('venues.box-office.manage')
    );
  });
  protected readonly most = computed(() => this.shown()?.ticketsEach ?? 1);
  protected readonly desk = this.store.desk;

  protected readonly chosen = signal<readonly string[]>([]);
  protected readonly standing = signal<ReadonlyMap<string, number>>(new Map());
  protected readonly reduced = signal<ReadonlyMap<string, number>>(new Map());
  /** Places that wait for the money. */
  protected readonly counter = signal<Counter | undefined>(undefined);
  protected readonly sold = signal<readonly Ticket[]>([]);
  protected readonly note = signal('');
  protected readonly notOnSale = NOT_ON_SALE;
  protected readonly working = new Attempt((error) =>
    error instanceof ApiError && error.status === 409
      ? this.counter()
        ? TOO_LATE
        : NOT_ON_SALE
      : 'That didn’t work. Try it again in a moment.',
  );

  /** Free places in each area to stand in. */
  protected readonly room = computed(
    () =>
      new Map(
        this.shown()?.left.map(({ partId, places }) => [partId, places]) ?? [],
      ),
  );
  protected readonly colors = computed(() =>
    this.zones().map((zone) => ({
      id: zone.id,
      places: zone.places,
      color: zoneColor(zone),
    })),
  );
  protected readonly states = computed(
    () =>
      new Map<string, PlaceState>(
        [
          ...(this.shown()?.unavailable ?? []),
          ...[...this.room()].filter(([, left]) => !left).map(([id]) => id),
        ].map((id) => [id, 'taken']),
      ),
  );
  protected readonly textOf = computed(() => {
    const [plan, states] = [this.plan(), this.states()];
    const zoneOf = groupFinder(this.zones());
    return (id: string) => {
      const zone = zoneOf(id);
      const name = this.hallTexts.nameOf(plan, id);
      return states.has(id) || !zone
        ? `${name} · ${this.texts.text('Not free')}`
        : `${name} · ${this.texts.money(zone.price)}`;
    };
  });

  protected readonly lines = computed(() =>
    basketLines(this.plan(), this.zones(), {
      chosen: this.chosen(),
      standing: this.standing(),
      reduced: this.reduced(),
    }),
  );
  protected readonly count = computed(() =>
    this.lines().reduce((sum, { places }) => sum + places.length, 0),
  );
  protected readonly total = computed(() =>
    sumMoney(
      this.lines().map(({ total }) => total),
      this.currency(),
    ),
  );

  constructor() {
    describePage(() => ({
      title: this.shown()?.title ?? 'Sell at the door',
      description: 'Choose places, take the money, hand over the tickets.',
      isPrivate: true,
    }));
    // Whoever goes away with an open sale would block these places for minutes.
    inject(DestroyRef).onDestroy(() => {
      const open = this.counter();
      if (open) this.store.letGo(open).catch(() => undefined);
    });
  }

  protected find(wish: PlaceWish): void {
    const event = this.shown();
    if (!event) return;
    const places = bestPlaces(this.plan(), event, wish);
    this.note.set(
      places.length ? '' : 'So many places next to each other are not free.',
    );
    if (!places.length) return;
    this.chosen.set([...new Set(places)]);
    this.standing.set(
      new Map(this.room().has(places[0]) ? [[places[0], places.length]] : []),
    );
  }

  protected async keep(): Promise<void> {
    this.note.set('');
    await this.working.run(async () => {
      const answer = await this.store.keep({
        eventId: this.id(),
        ...placesToHold(this.lines()),
      });
      if ('holdCode' in answer) {
        this.counter.set(answer);
        return;
      }
      this.note.set('Somebody was faster. Choose other places for those.');
      this.chosen.update((chosen) => withoutGone(chosen, answer.gone));
      this.event.reload();
    });
  }

  protected async sell(paidWith: TicketPaidWith | undefined): Promise<void> {
    const counter = this.counter();
    if (!counter) return;
    const isSold = await this.working.run(async () =>
      this.sold.set(await this.store.sell(counter, paidWith)),
    );
    if (isSold) this.empty();
  }

  /** The customer thinks about it again. What they chose stays chosen. */
  protected async drop(): Promise<void> {
    const counter = this.counter();
    if (!counter) return;
    if (await this.working.run(() => this.store.letGo(counter)))
      this.counter.set(undefined);
  }

  protected expire(): void {
    this.counter.set(undefined);
    this.note.set(TOO_LATE);
    this.event.reload();
  }

  private empty(): void {
    this.counter.set(undefined);
    this.chosen.set([]);
    this.standing.set(new Map());
    this.reduced.set(new Map());
    this.event.reload();
  }
}
