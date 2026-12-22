import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { Moment, Moments } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import {
  BookingStatus,
  bookingTitle,
} from '@marketplace/entities/booking/model';
import { ViewingsStore } from '@marketplace/listing/viewings/data-access';
import { ViewingsNextSteps } from '@marketplace/listing/viewings/ui';
import { ViewingPageFacts } from '../viewing-page-facts/viewing-page-facts';
import { ViewingPageHeading } from '../viewing-page-heading/viewing-page-heading';
import { ViewingPageRelated } from '../viewing-page-related/viewing-page-related';
import { ViewingPageSkeleton } from '../viewing-page-skeleton/viewing-page-skeleton';
import { ViewingPageStory } from '../viewing-page-story/viewing-page-story';

/** When, where, and who you will meet. */
@Component({
  selector: 'listing-viewing-page',
  imports: [
    ActionsMenu,
    Alert,
    LoadFailure,
    Moments,
    PageLayout,
    Slot,
    TextPipe,
    ViewingPageFacts,
    ViewingPageHeading,
    ViewingPageRelated,
    ViewingPageSkeleton,
    ViewingPageStory,
    ViewingsNextSteps,
  ],
  templateUrl: './viewing-page.html',
  styles: `
    section {
      margin-block-start: calc(var(--space) * 8);
    }
    section:first-child {
      margin-block-start: 0;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.25rem / 1.3 var(--font-heading);
    }
  `,
})
export class ViewingPage {
  private readonly store = inject(ViewingsStore);

  protected readonly id = injectRouteId();
  protected readonly booking = this.store.one(this.id);
  private readonly around = this.store.listings(() => ({ pageSize: 4 }));
  protected readonly others = computed(() =>
    this.around.hasValue() ? this.around.value().items : [],
  );

  protected readonly moments = computed((): readonly Moment[] => {
    const booking = this.booking.hasValue() ? this.booking.value() : undefined;
    return [
      { label: 'Starts', at: booking?.startsAt },
      { label: 'Ends', at: booking?.endsAt },
      { label: 'Booked', at: booking?.bookedAt },
    ];
  });
  protected readonly steps = computed(() =>
    this.booking.hasValue() ? this.store.steps(this.booking.value()) : [],
  );
  protected readonly moving = new Attempt();

  constructor() {
    describePage(() => {
      const booking = this.booking.hasValue()
        ? this.booking.value()
        : undefined;
      return {
        title: booking ? bookingTitle(booking) : 'Viewing',
        description: booking?.note,
      };
    });
  }

  protected async move(status: BookingStatus): Promise<void> {
    const booking = this.booking.value();
    if (!booking) return;
    await this.moving.run(async () =>
      this.booking.set(await this.store.move(booking, status)),
    );
  }
}
