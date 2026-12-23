import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Alert } from '@marketplace/design-system/alert';
import { Button } from '@marketplace/design-system/button';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Listing } from '@marketplace/entities/listing/model';
import { ListingPicture } from '@marketplace/entities/listing/ui';
import { InventoryStore } from '@marketplace/selling/inventory/data-access';
import { endingWithin } from '@marketplace/selling/inventory/util';
import { Due } from '@marketplace/selling/parts/ui';
import {
  ExpiringListingsOptions,
  readExpiringListingsOptions,
} from '../expiring-listings-options';

const DAY = 86_400_000;

/** What goes offline within days, and a way to give it more time. */
@Component({
  selector: 'selling-expiring-listings-widget',
  imports: [
    Alert,
    Button,
    Due,
    ErrorMessage,
    ListingPicture,
    LoadingState,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './expiring-listings-widget.html',
  styleUrl: './expiring-listings-widget.scss',
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && list.hasValue() && !listings().length`,
  },
})
export class ExpiringListingsWidget {
  private readonly widget = injectWidget<ExpiringListingsOptions>();
  private readonly store = inject(InventoryStore);
  private readonly permissions = inject(Permissions);
  private readonly now = new Date();

  protected readonly label = this.widget.label;
  protected readonly options = readExpiringListingsOptions(this.widget.options);
  protected readonly canManage = computed(() =>
    this.permissions.can('selling.inventory.manage'),
  );
  /** By the day, so the server and the browser ask for the same. */
  protected readonly list = this.store.list(() => ({
    sort: 'endsAt',
    filters: {
      status: 'live',
      endsAt: `${this.dayIn(0)}..${this.dayIn(this.options.days + 1)}`,
    },
    pageSize: 5,
  }));
  protected readonly listings = computed(() =>
    this.list.hasValue()
      ? endingWithin(this.list.value().items, this.options.days, this.now)
      : [],
  );
  protected readonly work = new Attempt();

  protected extend({ id, endsAt = '' }: Listing): Promise<boolean> {
    const later = Date.parse(endsAt) + this.options.extendBy * DAY;
    return this.work.run(() =>
      this.store.change(id, { endsAt: new Date(later).toISOString() }),
    );
  }

  private dayIn(days: number): string {
    return new Date(this.now.getTime() + days * DAY).toISOString().slice(0, 10);
  }
}
