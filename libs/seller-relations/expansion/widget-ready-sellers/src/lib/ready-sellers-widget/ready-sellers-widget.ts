import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { SELLER_KIND_OPTIONS } from '@marketplace/entities/seller/model';
import { SellerLabel, SellerTitlePipe } from '@marketplace/entities/seller/ui';
import { ExpansionStore } from '@marketplace/seller-relations/expansion/data-access';
import {
  ReadySellersOptions,
  readReadySellersOptions,
} from '../ready-sellers-options';

/** Verified sellers who could sell in another market. */
@Component({
  selector: 'seller-relations-ready-sellers-widget',
  imports: [
    ChoicePipe,
    DatePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    SellerLabel,
    SellerTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './ready-sellers-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((sellers.hasValue() && !sellers.value().items.length))`,
  },
})
export class ReadySellersWidget {
  private readonly widget = injectWidget<ReadySellersOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ExpansionStore);
  protected readonly options = readReadySellersOptions(this.widget.options);
  protected readonly sellers = this.store.sellers(() => ({
    sort: '-sales',
    filters: { status: 'active' },
    pageSize: 60,
  }));
  protected readonly shown = computed(() => {
    const all = this.sellers.hasValue()
      ? (this.sellers.value()?.items ?? [])
      : [];
    const fitting = all.filter(({ verified }) => verified);
    return (fitting.length ? fitting : all).slice(0, this.options.count);
  });
  protected readonly kindOptions = SELLER_KIND_OPTIONS;
}
