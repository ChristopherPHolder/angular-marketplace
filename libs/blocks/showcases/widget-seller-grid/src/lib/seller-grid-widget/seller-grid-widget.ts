import { Component, inject } from '@angular/core';
import { BlockHeading } from '@marketplace/blocks/parts/ui';
import { ShowcasesStore } from '@marketplace/blocks/showcases/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { SellerCard } from '@marketplace/entities/seller/ui';
import {
  SellerGridOptions,
  readSellerGridOptions,
} from '../seller-grid-options';
import { SellerGridSkeleton } from '../seller-grid-skeleton/seller-grid-skeleton';

/** The people and shops behind what is for sale, the best rated first. */
@Component({
  selector: 'blocks-seller-grid-widget',
  imports: [
    BlockHeading,
    EmptyState,
    ErrorMessage,
    Link,
    MarketLink,
    SellerCard,
    SellerGridSkeleton,
    TextPipe,
  ],
  templateUrl: './seller-grid-widget.html',
  styleUrl: './seller-grid-widget.scss',
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((sellers.hasValue() && !sellers.value().items.length))`,
  },
})
export class SellerGridWidget {
  private readonly widget = injectWidget<SellerGridOptions>();
  private readonly store = inject(ShowcasesStore);
  protected readonly options = readSellerGridOptions(this.widget.options);
  protected readonly sellers = this.store.sellers(() => ({
    filters: { status: 'active' },
    sort: '-rating',
    pageSize: this.options.count,
  }));
}
