import { Component, inject } from '@angular/core';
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
import { BIDDER_WAY_OPTIONS } from '@marketplace/entities/bidder/model';
import { BidderLabel, BidderTitlePipe } from '@marketplace/entities/bidder/ui';
import { BiddersStore } from '@marketplace/saleroom/bidders/data-access';
import {
  BiddersToApproveOptions,
  readBiddersToApproveOptions,
} from '../bidders-to-approve-options';

/** People who registered to bid and still wait to be let in. */
@Component({
  selector: 'saleroom-bidders-to-approve-widget',
  imports: [
    BidderLabel,
    BidderTitlePipe,
    ChoicePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    MoneyPipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './bidders-to-approve-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((bidders.hasValue() && !bidders.value().items.length))`,
  },
})
export class BiddersToApproveWidget {
  private readonly widget = injectWidget<BiddersToApproveOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(BiddersStore);
  protected readonly options = readBiddersToApproveOptions(this.widget.options);
  protected readonly bidders = this.store.list(() => ({
    sort: 'registeredAt',
    filters: { status: 'registered' },
    pageSize: this.options.count,
  }));
  protected readonly wayOptions = BIDDER_WAY_OPTIONS;
}
