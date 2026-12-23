import {
  Component,
  computed,
  effect,
  inject,
  signal,
  untracked,
} from '@angular/core';
import { ListRequest } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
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
import { AccordionItem } from '@marketplace/design-system/accordion';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { VenueEvent } from '@marketplace/entities/venue-event/model';
import { groupFinder } from '@marketplace/toolkit/hall-plan';
import { EventsStore } from '@marketplace/venues/events/data-access';
import { zoneColor } from '@marketplace/venues/events/util';
import {
  HallTexts,
  NumberField,
  PlaceChooser,
  SaveBar,
  UndoButtons,
} from '@marketplace/venues/halls/ui';
import { PriceDraft } from '@marketplace/venues/price-plans/data-access';
import { HouseTotal } from '../house-total/house-total';
import { PriceStarter } from '../price-starter/price-starter';
import { ZoneList } from '../zone-list/zone-list';

/** What a new price costs at first. */
const FIRST_PRICE = 20;

/** Gives every place of an event a price, right on the plan of the hall. */
@Component({
  selector: 'venues-price-plan-editor-page',
  imports: [
    AccordionItem,
    Alert,
    Button,
    HouseTotal,
    Icon,
    LoadFailure,
    MarketLink,
    MoneyPipe,
    NumberField,
    NumberPipe,
    PageHeading,
    PageLayout,
    PlaceChooser,
    PriceStarter,
    SaveBar,
    Skeleton,
    Slot,
    TextPipe,
    TimePipe,
    UndoButtons,
    ZoneList,
  ],
  providers: [PriceDraft],
  templateUrl: './price-plan-editor-page.html',
  styleUrl: './price-plan-editor-page.scss',
})
export class PricePlanEditorPage {
  protected readonly id = injectRouteId();
  protected readonly draft = inject(PriceDraft);
  private readonly store = inject(EventsStore);
  private readonly permissions = inject(Permissions);
  private readonly texts = inject(Texts);
  private readonly hallTexts = inject(HallTexts);
  private readonly market = inject(MarketStore);

  protected readonly event = this.store.one(this.id);
  protected readonly hall = this.store.hall(() =>
    this.event.hasValue() ? this.event.value().venueId : undefined,
  );
  /** Whose prices could be taken, because they are in the same hall. */
  private readonly others = this.store.list((): ListRequest | undefined =>
    this.event.hasValue()
      ? {
          filters: { venueId: this.event.value().venueId },
          sort: '-startsAt',
          pageSize: 30,
        }
      : undefined,
  );
  protected readonly models = computed(() =>
    this.others.hasValue()
      ? this.others
          .value()
          .items.filter(({ id, zones }) => id !== this.id() && zones.length)
          .slice(0, 8)
      : [],
  );
  protected readonly canManage = computed(() =>
    this.permissions.can('venues.price-plans.manage'),
  );
  protected readonly currency = computed(
    () =>
      this.draft.zones()[0]?.price.currency ??
      this.market.configuration().currency,
  );
  protected readonly isReady = signal(false);
  protected readonly chosen = signal<readonly string[]>([]);
  protected readonly percent = signal(5);
  protected readonly saving = new Attempt();
  protected readonly isSaved = signal(false);

  protected readonly colors = computed(() =>
    this.draft.zones().map((zone) => ({
      id: zone.id,
      places: zone.places,
      color: zoneColor(zone),
    })),
  );
  protected readonly textOf = computed(() => {
    const [plan, zones] = [this.draft.plan(), this.draft.zones()];
    const zoneOf = groupFinder(zones);
    return (id: string) => {
      const zone = zoneOf(id);
      const price = zone
        ? `${zone.name}, ${this.texts.money(zone.price)}`
        : this.texts.text('No price yet');
      return `${this.hallTexts.nameOf(plan, id)} · ${price}`;
    };
  });

  constructor() {
    describePage(() => ({
      title: this.event.hasValue()
        ? `${this.event.value().title}: ${this.texts.text('Prices')}`
        : 'Prices',
      description:
        'Give every place a price, and see what a full house brings.',
      isPrivate: true,
    }));
    effect(() => {
      if (!this.event.hasValue() || !this.hall.hasValue()) return;
      const [event, { plan }] = [this.event.value(), this.hall.value()];
      // Loading again must not throw away what somebody typed in the meantime.
      if (untracked(this.isReady)) return;
      this.draft.start(event, plan);
      this.isReady.set(true);
    });
  }

  protected give(zoneId?: string): void {
    this.draft.give(this.chosen(), zoneId);
    this.chosen.set([]);
  }

  /** What is chosen gets it at once. */
  protected add(): void {
    this.draft.add(
      this.texts.text('Price {number}', {
        number: this.draft.zones().length + 1,
      }),
      { amount: FIRST_PRICE, currency: this.currency() },
      this.chosen(),
    );
    this.chosen.set([]);
  }

  protected take({ zones }: VenueEvent): void {
    this.draft.replace(zones);
  }

  protected async save(): Promise<void> {
    this.isSaved.set(
      await this.saving.run(async () => {
        await this.store.change(this.id(), { zones: this.draft.zones() });
        this.draft.markSaved();
      }),
    );
  }
}
