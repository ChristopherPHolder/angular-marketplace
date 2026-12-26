import { Component, computed, inject, signal } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { choiceIn } from '@marketplace/core/kinds/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
  TimePipe,
} from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { ListEmpty } from '@marketplace/core/tables/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import {
  SegmentedControl,
  SegmentedOption,
} from '@marketplace/design-system/segmented-control';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Stat } from '@marketplace/design-system/stat';
import { PLACE_HOLD_REASON_OPTIONS } from '@marketplace/entities/venue-event/model';
import { EventsStore } from '@marketplace/venues/events/data-access';
import { HoldsStore } from '@marketplace/venues/holds/data-access';
import { HoldRow, holdRows, releaseHold } from '@marketplace/venues/holds/util';

const VIEWS = [
  { value: '', label: 'All of them' },
  { value: 'soon', label: 'Ending soon' },
  { value: 'ended', label: 'Ended' },
];

/** Every place that is kept for somebody, the ones to ask about first. */
@Component({
  selector: 'venues-held-places-page',
  imports: [
    Alert,
    Button,
    DatePipe,
    ErrorMessage,
    ListEmpty,
    LoadingState,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    PageHeading,
    PageLayout,
    SegmentedControl,
    SegmentedOption,
    Slot,
    Stat,
    TextPipe,
    TimePipe,
  ],
  templateUrl: './held-places-page.html',
  styleUrl: './held-places-page.scss',
})
export class HeldPlacesPage {
  private readonly events = inject(EventsStore);
  private readonly store = inject(HoldsStore);
  private readonly texts = inject(Texts);
  private readonly permissions = inject(Permissions);
  private readonly market = inject(MarketStore);

  protected readonly address = injectListAddress({
    sort: '',
    filters: ['view'],
  });
  protected readonly views = VIEWS;
  protected readonly list = this.events.list(() => ({
    filters: { status: 'draft,announced,on-sale,paused' },
    sort: 'startsAt',
    pageSize: 100,
  }));
  private readonly halls = this.events.openHalls();
  protected readonly canManage = computed(() =>
    this.permissions.can('venues.holds.manage'),
  );
  protected readonly working = new Attempt();
  protected readonly done = signal('');

  private readonly rows = computed(() => {
    const plans = new Map(
      this.halls.hasValue()
        ? this.halls.value().items.map(({ id, plan }) => [id, plan])
        : [],
    );
    return holdRows(
      this.list.hasValue() ? this.list.value().items : [],
      (venueId) => plans.get(venueId),
      new Date(),
    );
  });
  protected readonly shown = computed(() => {
    const { view } = this.address.filters();
    return this.rows()
      .filter(({ state }) => !view || state === view)
      .map((row) => ({
        ...row,
        key: `${row.event.id} ${row.hold.id}`,
        reason: choiceIn(PLACE_HOLD_REASON_OPTIONS, row.hold.reason).label,
        price: this.moneyOf(row.worth),
        releaseLabel: this.texts.text('Release {name}', {
          name: `${row.hold.name}, ${row.event.title}`,
        }),
      }));
  });
  /** What has ended holds nothing any more. */
  protected readonly total = computed(() =>
    this.rows()
      .filter(({ state }) => state !== 'ended')
      .reduce(
        (sum, { places, worth }) => ({
          places: sum.places + places,
          worth: sum.worth + worth,
        }),
        { places: 0, worth: 0 },
      ),
  );
  protected readonly worth = computed(() => this.moneyOf(this.total().worth));

  constructor() {
    describePage(() => ({
      title: 'Held places',
      description: 'Places kept for artists, press and the technical desk.',
      isPrivate: true,
    }));
  }

  protected async release({ event, hold }: HoldRow): Promise<void> {
    this.done.set('');
    const isDone = await this.working.run(() =>
      this.store.change(event.id, (holds) => releaseHold(holds, hold.id)),
    );
    if (isDone) this.done.set('Everybody can buy them again.');
  }

  private moneyOf(amount: number) {
    return { amount, currency: this.market.configuration().currency };
  }
}
