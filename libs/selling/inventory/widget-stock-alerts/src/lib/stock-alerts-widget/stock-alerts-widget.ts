import { Component, computed, inject, signal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Attempt } from '@marketplace/core/errors/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Permissions } from '@marketplace/core/permissions/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Alert } from '@marketplace/design-system/alert';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Listing } from '@marketplace/entities/listing/model';
import { InventoryStore } from '@marketplace/selling/inventory/data-access';
import { runningOut } from '@marketplace/selling/inventory/util';
import {
  StockAlertsOptions,
  readStockAlertsOptions,
} from '../stock-alerts-options';

/** How many more a click adds. */
const REFILL = 5;

/** What nobody can buy soon, and a way to fill it up again. */
@Component({
  selector: 'selling-stock-alerts-widget',
  imports: [
    Alert,
    Badge,
    Button,
    ErrorMessage,
    LoadingState,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './stock-alerts-widget.html',
  styleUrl: './stock-alerts-widget.scss',
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && list.hasValue() && !listings().length`,
  },
})
export class StockAlertsWidget {
  private readonly widget = injectWidget<StockAlertsOptions>();
  private readonly store = inject(InventoryStore);
  private readonly permissions = inject(Permissions);

  protected readonly label = this.widget.label;
  protected readonly options = readStockAlertsOptions(this.widget.options);
  protected readonly refill = REFILL;
  protected readonly canManage = computed(() =>
    this.permissions.can('selling.inventory.manage'),
  );
  protected readonly list = this.store.list(() => ({
    sort: 'quantity',
    filters: { status: 'live', quantity: `..${this.options.atMost}` },
    pageSize: this.options.count,
  }));
  protected readonly listings = computed(() =>
    this.list.hasValue()
      ? runningOut(this.list.value().items, this.options.atMost)
      : [],
  );

  protected readonly filled = signal<string | undefined>(undefined);
  protected readonly work = new Attempt();

  protected async fill({ id, title, quantity }: Listing): Promise<void> {
    const isDone = await this.work.run(() =>
      this.store.change(id, { quantity: quantity + REFILL }),
    );
    if (isDone) this.filled.set(title);
  }
}
