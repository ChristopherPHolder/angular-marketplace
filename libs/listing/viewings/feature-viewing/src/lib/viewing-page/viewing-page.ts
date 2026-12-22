import { Component, computed, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ApiError } from '@marketplace/core/api/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Seo } from '@marketplace/core/seo/data-access';
import { Alert } from '@marketplace/design-system/alert';
import { EmptyState } from '@marketplace/design-system/empty-state';
import {
  BookingStatus,
  bookingTitle,
} from '@marketplace/entities/booking/model';
import { ViewingsStore } from '@marketplace/listing/viewings/data-access';
import { ViewingsNextSteps } from '@marketplace/listing/viewings/ui';
import { ViewingPageActionsMenu } from '../viewing-page-actions-menu/viewing-page-actions-menu';
import { ViewingPageHeader } from '../viewing-page-header/viewing-page-header';
import { ViewingPageHistory } from '../viewing-page-history/viewing-page-history';
import { ViewingPageMainSection } from '../viewing-page-main-section/viewing-page-main-section';
import { ViewingPageRelatedSection } from '../viewing-page-related-section/viewing-page-related-section';
import { ViewingPageSkeleton } from '../viewing-page-skeleton/viewing-page-skeleton';
import { ViewingPageSummary } from '../viewing-page-summary/viewing-page-summary';

/** Viewing: When, where, and who you will meet. */
@Component({
  selector: 'listing-viewing-page',
  imports: [
    Alert,
    EmptyState,
    ErrorMessage,
    PageLayout,
    Slot,
    TextPipe,
    ViewingPageActionsMenu,
    ViewingPageHeader,
    ViewingPageHistory,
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
  private readonly seo = inject(Seo);

  private readonly params = toSignal(inject(ActivatedRoute).params, {
    requireSync: true,
  });
  /** From the address. */
  protected readonly id = computed((): string => this.params()['id']);

  protected readonly booking = this.store.one(this.id);
  protected readonly isGone = computed(() => {
    const error = this.booking.error();
    return error instanceof ApiError && error.status === 404;
  });
  private readonly around = this.store.list(() => ({ pageSize: 5 }));
  protected readonly others = computed(() =>
    (this.around.hasValue() ? (this.around.value()?.items ?? []) : [])
      .filter(({ id }) => id !== this.id())
      .slice(0, 4),
  );
  protected readonly steps = computed(() => {
    const booking = this.booking.value();
    return booking ? this.store.steps(booking) : [];
  });
  protected readonly busy = signal(false);
  protected readonly problem = signal(false);

  constructor() {
    effect(() => {
      const booking = this.booking.hasValue()
        ? this.booking.value()
        : undefined;
      this.seo.describe({
        title: booking ? bookingTitle(booking) : 'Viewing',
        description: booking?.note,
      });
    });
  }

  protected async move(status: BookingStatus): Promise<void> {
    const booking = this.booking.value();
    if (!booking) return;
    this.busy.set(true);
    this.problem.set(false);
    try {
      this.booking.set(await this.store.move(booking, status));
    } catch {
      this.problem.set(true);
    } finally {
      this.busy.set(false);
    }
  }
}
