import { Component, computed, inject } from '@angular/core';
import { NoticesStore } from '@marketplace/blocks/notices/data-access';
import { BlockHeading, BlockSearch } from '@marketplace/blocks/parts/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MediaImage } from '@marketplace/core/media/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Link } from '@marketplace/design-system/link';
import { ListingTitlePipe } from '@marketplace/entities/listing/ui';
import { NotFoundOptions, readNotFoundOptions } from '../not-found-options';

/**
 * For an address that leads nowhere: a field to look for it, and a few things
 * that do exist.
 */
@Component({
  selector: 'blocks-not-found-widget',
  imports: [
    BlockHeading,
    BlockSearch,
    Link,
    ListingTitlePipe,
    MarketLink,
    MediaImage,
    TextPipe,
  ],
  templateUrl: './not-found-widget.html',
  styleUrl: './not-found-widget.scss',
})
export class NotFoundWidget {
  private readonly widget = injectWidget<NotFoundOptions>();
  private readonly store = inject(NoticesStore);
  protected readonly options = readNotFoundOptions(this.widget.options);
  private readonly listingsPage = this.store.listings(() => ({
    filters: { status: 'live' },
    sort: '-publishedAt',
    pageSize: 6,
  }));
  protected readonly listings = computed(() =>
    this.listingsPage.hasValue()
      ? (this.listingsPage.value()?.items ?? [])
      : [],
  );
}
