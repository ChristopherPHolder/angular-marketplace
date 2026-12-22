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
import { ViewingPageHeader } from '../viewing-page-header/viewing-page-header';
import { ViewingPageMainSection } from '../viewing-page-main-section/viewing-page-main-section';
import { ViewingPageRelatedSection } from '../viewing-page-related-section/viewing-page-related-section';
import { ViewingPageSkeleton } from '../viewing-page-skeleton/viewing-page-skeleton';
import { ViewingPageSummary } from '../viewing-page-summary/viewing-page-summary';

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
    ViewingPageHeader,
    ViewingPageMainSection,
    ViewingPageRelatedSection,
    ViewingPageSkeleton,
    ViewingPageSummary,
    ViewingsNextSteps,
  ],
  templateUrl: './viewing-page.html',
  styles: `
    .columns {
      display: grid;
      gap: calc(var(--space) * 8);
      margin-block: calc(var(--space) * 6);
    }
    .columns > div {
      display: grid;
      align-content: start;
      gap: calc(var(--space) * 8);
      min-inline-size: 0;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    @media (width >= 60rem) {
      .columns {
        grid-template-columns: minmax(0, 1fr) 22rem;
      }
      aside {
        position: sticky;
        inset-block-start: calc(var(--space) * 4);
        align-self: start;
      }
    }
  `,
})
export class ViewingPage {
  private readonly store = inject(ViewingsStore);

  protected readonly id = injectRouteId();
  protected readonly booking = this.store.one(this.id);
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    this.around.hasValue()
      ? this.around.value().items.filter(({ id }) => id !== this.id())
      : [],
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
