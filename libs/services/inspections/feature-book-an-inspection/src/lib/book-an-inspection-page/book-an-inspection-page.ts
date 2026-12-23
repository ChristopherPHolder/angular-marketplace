import { Component, computed, inject } from '@angular/core';
import { Attempt } from '@marketplace/core/errors/util';
import {
  PageHeading,
  PageLayout,
  Slot,
  WithSummary,
} from '@marketplace/core/layout/ui';
import { Texts } from '@marketplace/core/localization/util';
import {
  AmountPipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import {
  Navigation,
  injectAddressValues,
} from '@marketplace/core/navigation/data-access';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { TimePicker } from '@marketplace/design-system/time-picker';
import { ListingRow } from '@marketplace/entities/listing/ui';
import { InspectionStore } from '@marketplace/services/inspections/data-access';
import {
  INSPECTION_PLANS,
  inspectionPlan,
  visitDays,
  visitTimes,
} from '@marketplace/services/inspections/util';
import { PricedChoice } from '@marketplace/services/overview/ui';
import { toDay } from '@marketplace/toolkit/dates';

/** Sends somebody who knows what to look at, before anybody pays the seller. */
@Component({
  selector: 'services-book-an-inspection-page',
  imports: [
    Alert,
    AmountPipe,
    Button,
    DatePipe,
    EmptyState,
    FormField,
    Input,
    ListingRow,
    LoadingState,
    PageHeading,
    PageLayout,
    PricedChoice,
    Slot,
    TextPipe,
    TimePicker,
    WithSummary,
  ],
  templateUrl: './book-an-inspection-page.html',
  styleUrl: './book-an-inspection-page.scss',
})
export class BookAnInspectionPage {
  private readonly store = inject(InspectionStore);
  private readonly navigation = inject(Navigation);
  protected readonly language = inject(Texts).language;

  protected readonly days = visitDays(toDay(new Date()));
  private readonly address = injectAddressValues(
    () => ({ listing: '', plan: 'check', day: this.days.from, time: '' }),
    (values) => ({
      ...values,
      plan: inspectionPlan(values.plan).id,
      day:
        values.day >= this.days.from && values.day <= this.days.to
          ? values.day
          : this.days.from,
    }),
  );
  protected readonly wish = this.address.values;
  protected readonly plan = computed(() => inspectionPlan(this.wish().plan));
  protected readonly plans = INSPECTION_PLANS.map((plan) => ({
    ...plan,
    value: plan.id,
    label: plan.name,
  }));

  protected readonly listing = this.store.listing(
    () => this.wish().listing || undefined,
  );
  protected readonly item = computed(() =>
    this.listing.hasValue() ? this.listing.value() : undefined,
  );

  private readonly visits = this.store.visits(() => this.wish().day);
  protected readonly times = computed(() => {
    const { day } = this.wish();
    const { minutes } = this.plan();
    const all = visitTimes(day, minutes);
    const free = this.visits.hasValue()
      ? visitTimes(day, minutes, this.visits.value())
      : [];
    return {
      from: all[0],
      to: all.at(-1),
      free,
      taken: all.filter((time) => !free.includes(time)),
      areKnown: this.visits.hasValue(),
    };
  });
  /** Only while it is still free. */
  protected readonly time = computed(() =>
    this.times().free.includes(this.wish().time) ? this.wish().time : '',
  );
  protected readonly booking = new Attempt();

  constructor() {
    describePage(() => ({
      title: 'Have it looked at',
      description:
        'Somebody who knows what to look at goes there, before you pay.',
    }));
  }

  protected change(changes: Partial<ReturnType<typeof this.wish>>): void {
    this.address.change(changes);
  }

  protected async book(listingId: string): Promise<void> {
    await this.booking.run(async () => {
      const { plan, day } = this.wish();
      const booking = await this.store.book({
        plan,
        day,
        listingId,
        time: this.time(),
      });
      if (booking) {
        await this.navigation.open(
          `services/inspections/inspection/${booking.id}`,
        );
      }
    });
    // Somebody else may have been faster.
    if (this.booking.problem()) this.visits.reload();
  }
}
