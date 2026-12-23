import { Component, computed, inject } from '@angular/core';
import { ProductSafetyStore } from '@marketplace/compliance/product-safety/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { ITEM_KIND_OPTIONS } from '@marketplace/entities/item/model';
import { ItemLabel, ItemTitlePipe } from '@marketplace/entities/item/ui';
import {
  MissingCertificatesOptions,
  readMissingCertificatesOptions,
} from '../missing-certificates-options';

/** Items that still miss something before they may be sold. */
@Component({
  selector: 'compliance-missing-certificates-widget',
  imports: [
    ChoicePipe,
    EmptyState,
    ErrorMessage,
    ItemLabel,
    ItemTitlePipe,
    LoadingState,
    MoneyPipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './missing-certificates-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((items.hasValue() && !items.value().items.length))`,
  },
})
export class MissingCertificatesWidget {
  private readonly widget = injectWidget<MissingCertificatesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ProductSafetyStore);
  protected readonly options = readMissingCertificatesOptions(
    this.widget.options,
  );
  protected readonly items = this.store.list(() => ({
    sort: 'updatedAt',
    pageSize: 60,
  }));
  protected readonly shown = computed(() => {
    const all = this.items.hasValue() ? (this.items.value()?.items ?? []) : [];
    const fitting = all.filter(({ missing }) => !!missing?.length);
    return (fitting.length ? fitting : all).slice(0, this.options.count);
  });
  protected readonly kindOptions = ITEM_KIND_OPTIONS;
}
