import {
  ResourceRef,
  Service,
  Signal,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ListRequest, Page, reloadOn } from '@marketplace/core/api/util';
import { Notifications } from '@marketplace/core/notifications/util';
import {
  ReviewLoader,
  ReviewRepository,
} from '@marketplace/entities/review/data-access';
import { Review } from '@marketplace/entities/review/model';
import { SellerLoader } from '@marketplace/entities/seller/data-access';
import { Seller } from '@marketplace/entities/seller/model';

/** Reviews still being checked, or taken down, aren't part of it. */
const PUBLIC = { status: 'published' };

/** What buyers say about a seller, and what the seller says to that. */
@Service()
export class ReputationStore {
  private readonly reviews = inject(ReviewLoader);
  private readonly sellers = inject(SellerLoader);
  private readonly repository = inject(ReviewRepository);
  private readonly notifications = inject(Notifications);
  private readonly version = signal(0);

  /** What everybody can read about this seller. Loads again after an answer, and when somebody wrote. */
  list(
    request: () => ListRequest | undefined = () => ({}),
  ): ResourceRef<Page<Review> | undefined> {
    const found = this.reviews.list(() => {
      const asked = request();
      return (
        asked && {
          ...asked,
          side: 'selling',
          filters: { ...asked.filters, ...PUBLIC },
        }
      );
    });
    return reloadOn(found, () => {
      this.version();
      this.notifications.about('review.posted')();
    });
  }

  /** How many there are, such as `count({ answer: '-' })` without an answer. */
  count(
    filters: Readonly<Record<string, string>> = {},
  ): Signal<number | undefined> {
    const page = this.list(() => ({ filters, pageSize: 1 }));
    return computed(() => (page.hasValue() ? page.value()?.total : undefined));
  }

  /** The seller somebody is, with what the market counts about them. */
  self(): Signal<Seller | undefined> {
    const page = this.sellers.list(() => ({ side: 'selling', pageSize: 1 }));
    return computed(() =>
      page.hasValue() ? page.value()?.items[0] : undefined,
    );
  }

  async answer({ id }: Review, answer: string): Promise<Review> {
    const review = await this.repository.change(id, { answer });
    this.version.update((version) => version + 1);
    return review;
  }
}
