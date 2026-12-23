import { Component, inject } from '@angular/core';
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
import { QUOTE_KIND_OPTIONS } from '@marketplace/entities/quote/model';
import { QuoteLabel, QuoteTitlePipe } from '@marketplace/entities/quote/ui';
import { EstimatesStore } from '@marketplace/repairs/estimates/data-access';
import {
  EstimatesToApproveOptions,
  readEstimatesToApproveOptions,
} from '../estimates-to-approve-options';

/** Estimates that wait for a yes, the ones that run out first on top. */
@Component({
  selector: 'repairs-estimates-to-approve-widget',
  imports: [
    ChoicePipe,
    EmptyState,
    ErrorMessage,
    LoadingState,
    MoneyPipe,
    QuoteLabel,
    QuoteTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './estimates-to-approve-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((quotes.hasValue() && !quotes.value().items.length))`,
  },
})
export class EstimatesToApproveWidget {
  private readonly widget = injectWidget<EstimatesToApproveOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(EstimatesStore);
  protected readonly options = readEstimatesToApproveOptions(
    this.widget.options,
  );
  protected readonly quotes = this.store.list(() => ({
    sort: 'validUntil',
    filters: { status: 'offered' },
    pageSize: this.options.count,
  }));
  protected readonly kindOptions = QUOTE_KIND_OPTIONS;
}
