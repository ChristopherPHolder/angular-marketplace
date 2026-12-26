import { Component, computed, inject } from '@angular/core';
import { ActionsMenu } from '@marketplace/core/actions/ui';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage, LoadFailure } from '@marketplace/core/errors/ui';
import { KindTile } from '@marketplace/core/kinds/ui';
import {
  Arrangement,
  Each,
  PageLayout,
  Slot,
} from '@marketplace/core/layout/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Texts } from '@marketplace/core/localization/util';
import { PictureBanner } from '@marketplace/core/media/ui';
import { injectRouteId } from '@marketplace/core/navigation/data-access';
import { marketUrl } from '@marketplace/core/navigation/util';
import { describePage } from '@marketplace/core/seo/data-access';
import { ListEmpty } from '@marketplace/core/tables/ui';
import { Breadcrumb } from '@marketplace/design-system/breadcrumb';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CollectionsStore } from '@marketplace/discovery/collections/data-access';
import { COLLECTION_KIND } from '@marketplace/entities/collection/model';
import { ListingCollection } from '@marketplace/entities/listing/ui';

const OTHERS = 4;

/** What somebody put together, in their order, and more by others. */
@Component({
  selector: 'discovery-collection-page',
  imports: [
    ActionsMenu,
    Arrangement,
    Breadcrumb,
    Each,
    ErrorMessage,
    KindTile,
    ListEmpty,
    ListingCollection,
    LoadFailure,
    LoadingState,
    NumberPipe,
    PageLayout,
    PictureBanner,
    Slot,
    TextPipe,
  ],
  templateUrl: './collection-page.html',
  styleUrl: './collection-page.scss',
})
export class CollectionPage {
  private readonly store = inject(CollectionsStore);
  private readonly market = inject(MarketStore);
  private readonly texts = inject(Texts);
  protected readonly kind = COLLECTION_KIND;

  protected readonly id = injectRouteId();
  protected readonly context = computed(() => ({ collectionId: this.id() }));
  protected readonly one = this.store.one(this.id);
  protected readonly collection = computed(() =>
    this.one.hasValue() ? this.one.value() : undefined,
  );
  protected readonly wayHere = computed(() => [
    {
      label: this.texts.text('Collections'),
      link: marketUrl(
        this.market.configuration().market,
        'discovery/collections/collection-index',
      ),
    },
    { label: this.collection()?.name ?? '' },
  ]);

  /** Without what was sold or taken back since. */
  protected readonly listings = this.store.listings.some(
    () => this.collection()?.listingIds,
  );

  private readonly around = this.store.list(() => ({
    sort: '-followers',
    filters: { status: 'published' },
    pageSize: OTHERS + 1,
  }));
  protected readonly others = computed(() =>
    (this.around.hasValue() ? this.around.value().items : [])
      .filter(({ id }) => id !== this.id())
      .slice(0, OTHERS),
  );

  constructor() {
    describePage(() => {
      const collection = this.collection();
      return {
        title: collection?.name ?? 'Collection',
        description: collection?.description,
        image: collection?.cover?.src,
      };
    });
  }
}
