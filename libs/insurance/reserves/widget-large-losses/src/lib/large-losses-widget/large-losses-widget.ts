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
import { CLAIM_REASON_OPTIONS } from '@marketplace/entities/claim/model';
import { ClaimLabel, ClaimTitlePipe } from '@marketplace/entities/claim/ui';
import { ReservesStore } from '@marketplace/insurance/reserves/data-access';
import {
  LargeLossesOptions,
  readLargeLossesOptions,
} from '../large-losses-options';

/** The claims with the highest amounts. */
@Component({
  selector: 'insurance-large-losses-widget',
  imports: [
    ChoicePipe,
    ClaimLabel,
    ClaimTitlePipe,
    EmptyState,
    ErrorMessage,
    LoadingState,
    MoneyPipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './large-losses-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((claims.hasValue() && !claims.value().items.length))`,
  },
})
export class LargeLossesWidget {
  private readonly widget = injectWidget<LargeLossesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ReservesStore);
  protected readonly options = readLargeLossesOptions(this.widget.options);
  protected readonly claims = this.store.claims(() => ({
    sort: '-amount',
    filters: { status: 'escalated' },
    pageSize: this.options.count,
  }));
  protected readonly reasonOptions = CLAIM_REASON_OPTIONS;
}
