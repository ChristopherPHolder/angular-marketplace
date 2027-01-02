import { Component, inject } from '@angular/core';
import { BlockHeading } from '@marketplace/blocks/parts/ui';
import { ShowcasesStore } from '@marketplace/blocks/showcases/data-access';
import { KindCard } from '@marketplace/core/kinds/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Avatar } from '@marketplace/design-system/avatar';
import { Link } from '@marketplace/design-system/link';
import { Marquee } from '@marketplace/design-system/marquee';
import { SELLER_VIEWS } from '@marketplace/entities/seller/ui';
import {
  SellerGridOptions,
  readSellerGridOptions,
} from '../seller-grid-options';

/** The people and shops behind what is for sale, the best rated first. */
@Component({
  selector: 'blocks-seller-grid-widget',
  imports: [
    Avatar,
    BlockHeading,
    KindCard,
    Link,
    MarketLink,
    Marquee,
    TextPipe,
    WidgetFrame,
  ],
  templateUrl: './seller-grid-widget.html',
  styleUrl: './seller-grid-widget.scss',
})
export class SellerGridWidget {
  protected readonly sellerViews = SELLER_VIEWS;
  private readonly widget = injectWidget<SellerGridOptions>();
  private readonly store = inject(ShowcasesStore);
  protected readonly design = this.widget.design ?? 'cards';
  protected readonly options = readSellerGridOptions(this.widget.options);
  protected readonly sellers = this.store.sellers(() => ({
    filters: {
      status: 'active',
      ...(this.options.specialties.length && {
        specialties: this.options.specialties.join(','),
      }),
    },
    sort: '-rating',
    pageSize: this.options.count,
  }));
}
