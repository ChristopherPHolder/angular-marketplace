import { Component, computed, inject, linkedSignal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { LoadFailure } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { FormSuccess } from '@marketplace/core/forms/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingHorizontalCard } from '@marketplace/entities/listing/ui';
import { Review } from '@marketplace/entities/review/model';
import { ReviewsStore } from '@marketplace/listing/reviews/data-access';
import { ReviewForm, WrittenReview } from '../review-form/review-form';
import { ReviewsToWrite } from '../reviews-to-write/reviews-to-write';

/** Saying what something is like. One review for each thing, which can be changed later. */
@Component({
  selector: 'listing-write-a-review-page',
  imports: [
    Alert,
    Button,
    FormSuccess,
    ListingHorizontalCard,
    LoadFailure,
    LoadingState,
    MarketLink,
    PageHeading,
    PageLayout,
    ReviewForm,
    ReviewsToWrite,
    Slot,
    TextPipe,
  ],
  templateUrl: './write-a-review-page.html',
  styles: `
    ds-alert {
      display: block;
      margin-block-end: calc(var(--space) * 4);
    }
    .next {
      margin: 0;
      color: var(--color-text-muted);
    }
  `,
})
export class WriteAReviewPage {
  private readonly store = inject(ReviewsStore);
  private readonly session = inject(Session);
  private readonly query = toSignal(inject(ActivatedRoute).queryParamMap, {
    requireSync: true,
  });

  protected readonly listingId = computed(
    () => this.query().get('listingId') || undefined,
  );
  protected readonly listing = this.store.listing(this.listingId);
  private readonly mine = this.store.mine(this.listingId);
  /** The form waits: what they wrote before belongs into it. */
  protected readonly isKnown = computed(
    () => this.mine.hasValue() || !!this.mine.error(),
  );
  protected readonly before = computed(() =>
    this.listingId() && this.mine.hasValue()
      ? this.mine.value().items[0]
      : undefined,
  );
  protected readonly sending = new Attempt();
  /** What became of it: read at once, or only after we have read it. */
  protected readonly sent = linkedSignal<
    string | undefined,
    Review | undefined
  >({ source: this.listingId, computation: () => undefined });

  constructor() {
    describePage(() => ({ title: 'Write a review', isPrivate: true }));
  }

  protected send(listing: Listing, written: WrittenReview): void {
    const before = this.before();
    void this.sending.run(async () => {
      this.sent.set(
        before
          ? await this.store.change(before.id, written)
          : await this.store.add({
              ...written,
              listingId: listing.id,
              sellerId: listing.sellerId,
              authorId: this.session.user()?.id ?? '',
            }),
      );
    });
  }
}
