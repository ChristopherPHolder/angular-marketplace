import { Component, inject } from '@angular/core';
import { CompetitorWatchStore } from '@marketplace/contract-pricing/competitor-watch/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ListingRow } from '@marketplace/entities/listing/ui';
import {
  PositionShiftOptions,
  readPositionShiftOptions,
} from '../position-shift-options';

/** Offers published lately, to see where the market goes. */
@Component({
  selector: 'contract-pricing-position-shift-widget',
  imports: [EmptyState, ErrorMessage, ListingRow, LoadingState, TextPipe],
  templateUrl: './position-shift-widget.html',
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
export class PositionShiftWidget {
  private readonly widget = injectWidget<PositionShiftOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CompetitorWatchStore);
  protected readonly options = readPositionShiftOptions(this.widget.options);
  protected readonly listings = this.store.list(() => ({
    sort: '-publishedAt',
    filters: { status: 'live' },
    pageSize: this.options.count,
  }));
}
