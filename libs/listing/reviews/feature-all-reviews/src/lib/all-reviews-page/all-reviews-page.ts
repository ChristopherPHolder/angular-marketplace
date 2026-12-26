import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { keepShowing } from '@marketplace/core/api/util';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { MovingList } from '@marketplace/core/motion/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { NextSteps } from '@marketplace/core/processes/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { Session } from '@marketplace/core/session/util';
import { ListEmpty, ListPages } from '@marketplace/core/tables/ui';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Chip } from '@marketplace/design-system/chip';
import { Icon } from '@marketplace/design-system/icon';
import { Select } from '@marketplace/design-system/select';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ListingHorizontalCard } from '@marketplace/entities/listing/ui';
import { Review, ReviewStatus } from '@marketplace/entities/review/model';
import { HelpedStore } from '@marketplace/listing/parts/data-access';
import { ReviewsStore } from '@marketplace/listing/reviews/data-access';
import { RatingBars, ReviewCard } from '@marketplace/listing/reviews/ui';

/** Everything people say about one listing, or about whatever was bought here. */
@Component({
  selector: 'listing-all-reviews-page',
  imports: [
    Alert,
    Button,
    Chip,
    ErrorMessage,
    Icon,
    ListEmpty,
    ListPages,
    ListingHorizontalCard,
    LoadingState,
    MarketLink,
    MovingList,
    NextSteps,
    PageHeading,
    PageLayout,
    RatingBars,
    ReviewCard,
    Select,
    Slot,
    TextPipe,
  ],
  templateUrl: './all-reviews-page.html',
  styleUrl: './all-reviews-page.scss',
})
export class AllReviewsPage {
  protected readonly store = inject(ReviewsStore);
  protected readonly helped = inject(HelpedStore);
  private readonly session = inject(Session);
  private readonly permissions = inject(Permissions);
  private readonly market = inject(MarketStore);
  private readonly texts = inject(Texts);
  private readonly query = toSignal(inject(ActivatedRoute).queryParamMap, {
    requireSync: true,
  });

  protected readonly listingId = computed(
    () => this.query().get('listingId') || undefined,
  );
  protected readonly listing = this.store.listing(this.listingId);
  protected readonly title = computed(() => {
    const about = this.listingId()
      ? this.listing.hasValue() && this.listing.value().title
      : this.market.configuration().name;
    return about
      ? this.texts.text('What people say about {what}', { what: about })
      : 'All reviews';
  });

  protected readonly address = injectListAddress({
    sort: '-helpful',
    filters: ['stars', 'withPictures'],
    pageSize: 10,
  });
  protected readonly orders = [
    { value: '-helpful', label: 'Most helpful first' },
    { value: '-writtenAt', label: 'Newest first' },
    { value: '-rating', label: 'Best first' },
    { value: 'rating', label: 'Worst first' },
  ];
  protected readonly stars = computed(
    () => Number(this.address.filters().stars) || undefined,
  );
  protected readonly onlyPictures = computed(
    () => this.address.filters().withPictures === 'true',
  );
  /** What a press on the stars keeps. */
  protected readonly kept = computed(() => {
    const { withPictures } = this.address.filters();
    const { sort } = this.address.request();
    return {
      listingId: this.listingId(),
      withPictures: withPictures || undefined,
      sort: sort === '-helpful' ? undefined : sort,
    };
  });

  protected readonly summary = this.store.summary(this.listingId);
  protected readonly reviews = keepShowing(
    this.store.list(() => {
      const listingId = this.listingId();
      const request = this.address.request();
      return {
        ...request,
        filters: {
          ...request.filters,
          status: 'published',
          ...(listingId && { listingId }),
        },
      };
    }),
  );

  protected readonly isStaff = computed(() =>
    this.permissions.can('operations.moderation.manage'),
  );
  /** Nobody else reads these yet. */
  protected readonly waiting = this.store.list(() => {
    const listingId = this.listingId();
    return this.isStaff()
      ? {
          sort: 'writtenAt',
          filters: { status: 'pending', ...(listingId && { listingId }) },
          pageSize: 5,
        }
      : undefined;
  });
  protected readonly work = new Attempt();

  constructor() {
    // Search engines find what is said about one listing on its own page.
    describePage(() => ({
      title: this.title(),
      isPrivate: !!this.listingId(),
    }));
  }

  protected isOwn({ authorId }: Review): boolean {
    return authorId === this.session.user()?.id;
  }

  protected move(review: Review, status: ReviewStatus): void {
    void this.work.run(() => this.store.move(review, status));
  }
}
