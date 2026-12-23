import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PayoutCard } from '@marketplace/entities/payout/ui';
import { IncentivesStore } from '@marketplace/quoting/incentives/data-access';
import {
  OpenDisputesOptions,
  readOpenDisputesOptions,
} from '../open-disputes-options';

/** Commission held back while somebody checks. */
@Component({
  selector: 'quoting-open-disputes-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    PayoutCard,
    TextPipe,
  ],
  templateUrl: './open-disputes-widget.html',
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
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((payouts.hasValue() && !payouts.value().items.length))`,
  },
})
export class OpenDisputesWidget {
  private readonly widget = injectWidget<OpenDisputesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(IncentivesStore);
  protected readonly options = readOpenDisputesOptions(this.widget.options);
  protected readonly payouts = this.store.list(() => ({
    sort: '-createdAt',
    filters: { status: 'held' },
    pageSize: this.options.count,
  }));
}
