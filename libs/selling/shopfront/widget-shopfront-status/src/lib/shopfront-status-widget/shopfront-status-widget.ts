import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { KindLabel } from '@marketplace/core/kinds/ui';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { Meter } from '@marketplace/design-system/meter';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Seller, SELLER_KIND } from '@marketplace/entities/seller/model';
import { ShopfrontStore } from '@marketplace/selling/shopfront/data-access';
import {
  shopfrontAnswers,
  shopfrontGaps,
  shopfrontShare,
} from '@marketplace/selling/shopfront/util';
import {
  ShopfrontStatusOptions,
  readShopfrontStatusOptions,
} from '../shopfront-status-options';

/** Whether the shop is open, how complete it looks and what to do next about it. */
@Component({
  selector: 'selling-shopfront-status-widget',
  imports: [
    Alert,
    Button,
    ErrorMessage,
    KindLabel,
    LoadingState,
    MarketLink,
    Meter,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './shopfront-status-widget.html',
  styleUrl: './shopfront-status-widget.scss',
  host: { '[hidden]': 'isDone()' },
})
export class ShopfrontStatusWidget {
  protected readonly sellerKind = SELLER_KIND;
  private readonly widget = injectWidget<ShopfrontStatusOptions>();
  private readonly store = inject(ShopfrontStore);
  private readonly permissions = inject(Permissions);

  protected readonly label = this.widget.label;
  protected readonly options = readShopfrontStatusOptions(this.widget.options);
  protected readonly canManage = computed(() =>
    this.permissions.can('selling.shopfront.manage'),
  );
  protected readonly own = this.store.own();
  protected readonly seller = computed(() =>
    this.own.hasValue() ? this.own.value().items.at(0) : undefined,
  );
  private readonly gaps = computed(() => {
    const seller = this.seller();
    return seller ? shopfrontGaps(shopfrontAnswers(seller)) : [];
  });
  protected readonly tips = computed(() =>
    this.gaps().slice(0, this.options.tips),
  );
  protected readonly share = computed(() => {
    const seller = this.seller();
    return seller ? shopfrontShare(shopfrontAnswers(seller)) : 0;
  });
  /** Somebody who is away should still find the way back. */
  protected readonly isDone = computed(
    () =>
      this.options.whenComplete === 'hide' &&
      this.seller()?.status === 'active' &&
      !this.gaps().length,
  );
  protected readonly work = new Attempt();

  protected open({ id }: Seller): Promise<boolean> {
    return this.work.run(() => this.store.save(id, { status: 'active' }));
  }
}
