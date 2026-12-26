import { ResourceRef, Service, inject } from '@angular/core';
import { SharedLoads, reloadOn } from '@marketplace/core/api/util';
import { KindStore, oneOf } from '@marketplace/core/kinds/data-access';
import { Session } from '@marketplace/core/session/util';
import { ListingLoader } from '@marketplace/entities/listing/data-access';
import { OrderLoader } from '@marketplace/entities/order/data-access';
import { Order } from '@marketplace/entities/order/model';
import { Review, ReviewDraft } from '@marketplace/entities/review/model';
import {
  ReviewLoader,
  ReviewRepository,
} from '@marketplace/entities/review/data-access';
import { ReviewSummary } from '@marketplace/listing/reviews/util';

/** Nobody goes through more. */
const MOST = 100;

/** What buyers say afterwards. */
@Service()
export class ReviewsStore extends KindStore<Review, ReviewDraft> {
  protected readonly domain = 'listing/reviews';
  protected readonly loader = inject(ReviewLoader);
  protected readonly repository = inject(ReviewRepository);
  /** For whoever looks after the market. */
  protected override readonly moves = [
    'published',
    'rejected',
    'hidden',
  ] as const;
  protected override readonly tells = [
    {
      on: 'create',
      topic: 'review.posted',
      text: 'New review: {what}',
      value: 'title',
    },
  ] as const;
  private readonly shared = inject(SharedLoads);
  private readonly session = inject(Session);
  private readonly orders = inject(OrderLoader);
  readonly listing = oneOf(ListingLoader);

  /** What all of them add up to, about one listing or about the whole market. */
  summary(
    listingId: () => string | undefined,
  ): ResourceRef<ReviewSummary | undefined> {
    const found = this.shared.follow(() => {
      const about = listingId();
      return {
        id: `reviews:${this.inMarket()}:${about ?? 'all'}`,
        loader: () =>
          this.api.get<ReviewSummary>(
            `${this.inMarket()}/areas/listing/reviews/summary`,
            { ...(about && { listingId: about }) },
          ),
      };
    });
    return reloadOn(found, () => this.version());
  }

  /** What somebody wrote themselves, the last first. Also what others can’t read yet. */
  mine(
    listingId: () => string | undefined = () => undefined,
  ): ResourceRef<{ readonly items: readonly Review[] } | undefined> {
    return this.list(() => {
      const authorId = this.session.user()?.id;
      const about = listingId();
      return (
        (authorId && {
          sort: '-writtenAt',
          filters: { authorId, ...(about && { listingId: about }) },
          pageSize: MOST,
        }) ||
        undefined
      );
    });
  }

  /** What arrived at somebody’s place. */
  arrived(): ResourceRef<{ readonly items: readonly Order[] } | undefined> {
    return this.orders.list(() =>
      this.session.user()
        ? {
            side: 'buying',
            sort: '-placedAt',
            filters: { status: 'delivered' },
            pageSize: MOST,
          }
        : undefined,
    );
  }
}
