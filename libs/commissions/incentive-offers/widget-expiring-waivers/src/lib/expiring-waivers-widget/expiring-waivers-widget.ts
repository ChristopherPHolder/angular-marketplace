import { Component, inject } from '@angular/core';
import { IncentiveOffersStore } from '@marketplace/commissions/incentive-offers/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { PROMOTION_KIND_OPTIONS } from '@marketplace/entities/promotion/model';
import {
  PromotionLabel,
  PromotionTitlePipe,
} from '@marketplace/entities/promotion/ui';
import {
  ExpiringWaiversOptions,
  readExpiringWaiversOptions,
} from '../expiring-waivers-options';

/** Waivers that end soon, the earliest first. */
@Component({
  selector: 'commissions-expiring-waivers-widget',
  imports: [
    ChoicePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    MoneyPipe,
    PromotionLabel,
    PromotionTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './expiring-waivers-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
      text-wrap: balance;
    }
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((promotions.hasValue() && !promotions.value().items.length))`,
  },
})
export class ExpiringWaiversWidget {
  private readonly widget = injectWidget<ExpiringWaiversOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(IncentiveOffersStore);
  protected readonly options = readExpiringWaiversOptions(this.widget.options);
  protected readonly promotions = this.store.list(() => ({
    sort: 'endsAt',
    filters: { status: 'active' },
    pageSize: this.options.count,
  }));
  protected readonly kindOptions = PROMOTION_KIND_OPTIONS;
}
