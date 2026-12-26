import { Component, computed, inject } from '@angular/core';
import { SocialProofStore } from '@marketplace/blocks/social-proof/data-access';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Marquee } from '@marketplace/design-system/marquee';
import { LISTING_KIND } from '@marketplace/entities/listing/model';
import {
  ActivityTickerOptions,
  readActivityTickerOptions,
} from '../activity-ticker-options';
import { News } from '../news';

/**
 * What just happened here, moving past: new things and new reviews. Nothing is
 * made up.
 */
@Component({
  selector: 'blocks-activity-ticker-widget',
  imports: [MarketLink, Marquee, MediaImage, TextPipe],
  templateUrl: './activity-ticker-widget.html',
  styleUrl: './activity-ticker-widget.scss',
})
export class ActivityTickerWidget {
  private readonly widget = injectWidget<ActivityTickerOptions>();
  private readonly store = inject(SocialProofStore);
  protected readonly options = readActivityTickerOptions(this.widget.options);
  private readonly listingsPage = this.store.listings(() => ({
    filters: { status: 'live' },
    sort: '-publishedAt',
    pageSize: 8,
  }));
  protected readonly listings = computed(() =>
    this.listingsPage.hasValue()
      ? (this.listingsPage.value()?.items ?? [])
      : [],
  );
  private readonly reviewsPage = this.store.reviews(() => ({
    filters: { status: 'published' },
    sort: '-writtenAt',
    pageSize: 8,
  }));
  protected readonly reviews = computed(() =>
    this.reviewsPage.hasValue() ? (this.reviewsPage.value()?.items ?? []) : [],
  );

  /** New things and new reviews in turn, so neither hides the other. */
  protected readonly news = computed((): readonly News[] => {
    const added = this.listings().map(
      (listing): News => ({
        id: 'new-' + listing.id,
        listingId: listing.id,
        name: LISTING_KIND.titleOf(listing),
        picture: listing.pictures[0],
        city: listing.location.city,
      }),
    );
    const said = this.reviews().map(
      (review): News => ({
        id: review.id,
        listingId: review.listingId,
        name: review.listingName,
        author: review.authorName,
        stars: review.rating,
      }),
    );
    return Array.from(
      { length: Math.max(added.length, said.length) },
      (_, index) => [added[index], said[index]].filter((one) => !!one),
    ).flat();
  });
}
