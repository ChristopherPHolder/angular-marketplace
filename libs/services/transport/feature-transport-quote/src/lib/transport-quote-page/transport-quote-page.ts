import { Component, computed, inject, signal } from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import {
  PageHeading,
  PageLayout,
  Slot,
  WithSummary,
} from '@marketplace/core/layout/ui';
import {
  AmountPipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectAddressValues } from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { ListingRow } from '@marketplace/entities/listing/ui';
import { AskForOffer, PricedChoice } from '@marketplace/services/overview/ui';
import { TransportStore } from '@marketplace/services/transport/data-access';
import {
  LoadQuestions,
  PlaceSearch,
  RouteMap,
} from '@marketplace/services/transport/ui';
import {
  CarriagePlace,
  TransportChoice,
  bookableDays,
  carriageDays,
  carriageService,
  guessLoad,
  pricesFor,
  readPlace,
  writePlace,
} from '@marketplace/services/transport/util';
import { toDay } from '@marketplace/toolkit/dates';
import { Bounds } from '@marketplace/toolkit/geometry';

const LIGHT = { kilograms: 25, canRoll: false };
const HEAVIEST = 40_000;

/** From where to where, how heavy and how soon: what it costs, and when it comes. */
@Component({
  selector: 'services-transport-quote-page',
  imports: [
    Alert,
    AmountPipe,
    AskForOffer,
    DatePipe,
    FormField,
    Input,
    ListingRow,
    LoadQuestions,
    PageHeading,
    PageLayout,
    PlaceSearch,
    PricedChoice,
    RouteMap,
    Skeleton,
    Slot,
    TextPipe,
    WithSummary,
  ],
  templateUrl: './transport-quote-page.html',
  styleUrl: './transport-quote-page.scss',
})
export class TransportQuotePage {
  private readonly store = inject(TransportStore);
  private readonly today = toDay(new Date());
  protected readonly days = bookableDays(this.today);

  private readonly about = injectAddressValues(() => ({ listing: '' }));
  protected readonly listing = this.store.listing(
    () => this.about.values().listing || undefined,
  );
  protected readonly item = computed(() =>
    this.listing.hasValue() ? this.listing.value() : undefined,
  );
  private readonly address = injectAddressValues(
    () => {
      const { location, attributes } = this.item() ?? {};
      const load = guessLoad(attributes ?? {}) ?? LIGHT;
      return {
        from: location
          ? writePlace({
              label: location.city,
              coordinates: location.coordinates,
            })
          : '',
        to: '',
        kilograms: load.kilograms,
        // An address knows numbers, not yes and no.
        rolls: Number(load.canRoll),
        stairs: 0,
        service: 'tour' as string,
        day: this.days.from,
      };
    },
    (values) => ({
      ...values,
      kilograms: Math.min(HEAVIEST, Math.max(1, values.kilograms)),
      service: carriageService(values.service).id,
      day:
        values.day >= this.days.from && values.day <= this.days.to
          ? values.day
          : this.days.from,
    }),
  );

  protected readonly values = this.address.values;
  protected readonly load = computed(() => {
    const { kilograms, rolls, stairs } = this.values();
    return { kilograms, canRoll: rolls > 0, hasStairs: stairs > 0 };
  });
  protected readonly from = computed(() => readPlace(this.values().from));
  protected readonly to = computed(() => readPlace(this.values().to));

  protected readonly typedFrom = signal('');
  protected readonly typedTo = signal('');
  protected readonly foundFrom = this.store.places(this.typedFrom);
  protected readonly foundTo = this.store.places(this.typedTo);

  protected readonly area = signal<Bounds | undefined>(undefined);
  private readonly shapes = this.store.ground(this.area);
  protected readonly ground = computed(() =>
    this.shapes.hasValue() ? (this.shapes.value() ?? []) : [],
  );

  /** As soon as both ends are known. */
  protected readonly choice = computed((): TransportChoice | undefined => {
    const [from, to] = [this.from(), this.to()];
    if (!from || !to) return undefined;
    const { service, day } = this.values();
    return {
      from,
      to,
      ...this.load(),
      service: carriageService(service).id,
      ...(service === 'day' && { day }),
    };
  });
  protected readonly prices = computed(() => {
    const choice = this.choice();
    return choice
      ? pricesFor(choice).map(({ service, total }) => ({
          value: service.id as string,
          label: service.name,
          text: service.text,
          price: total,
        }))
      : [];
  });
  protected readonly price = computed(() =>
    this.prices().find(({ value }) => value === this.values().service),
  );
  protected readonly arrival = computed(() => {
    const choice = this.choice();
    return choice && carriageDays(choice, this.today);
  });
  protected readonly asking = new Attempt();

  constructor() {
    describePage(() => ({
      title: 'Have it moved',
      description: 'From where to where, what it costs, and when it is there.',
    }));
  }

  protected change(changes: Partial<ReturnType<typeof this.values>>): void {
    this.address.change(changes);
  }

  protected setLoad(
    changes: Partial<
      Pick<TransportChoice, 'kilograms' | 'canRoll' | 'hasStairs'>
    >,
  ): void {
    const { kilograms, canRoll, hasStairs } = { ...this.load(), ...changes };
    this.change({
      kilograms,
      rolls: Number(canRoll),
      stairs: Number(hasStairs),
    });
  }

  protected setPlace(end: 'from' | 'to', place?: CarriagePlace): void {
    this.address.change({ [end]: place ? writePlace(place) : '' });
  }

  protected async ask(choice: TransportChoice): Promise<void> {
    await this.asking.run(() => this.store.ask(choice, this.item()?.id));
  }
}
