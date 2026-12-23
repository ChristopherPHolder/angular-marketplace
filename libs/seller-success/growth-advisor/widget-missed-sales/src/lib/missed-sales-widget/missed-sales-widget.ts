import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ListingRow } from '@marketplace/entities/listing/ui';
import { GrowthAdvisorStore } from '@marketplace/seller-success/growth-advisor/data-access';
import {
  MissedSalesOptions,
  readMissedSalesOptions,
} from '../missed-sales-options';

/** Listings many look at. */
@Component({
  selector: 'seller-success-missed-sales-widget',
  imports: [EmptyState, ErrorMessage, ListingRow, LoadingState, TextPipe],
  templateUrl: './missed-sales-widget.html',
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
    .items {
      display: grid;
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .items {
      gap: 0;
      font-size: 0.875rem;
    }
    li {
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((listings.hasValue() && !listings.value().items.length))`,
  },
})
export class MissedSalesWidget {
  private readonly widget = injectWidget<MissedSalesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(GrowthAdvisorStore);
  protected readonly options = readMissedSalesOptions(this.widget.options);
  protected readonly listings = this.store.list(() => ({
    sort: '-views',
    filters: { status: 'live' },
    pageSize: this.options.count,
  }));
}
