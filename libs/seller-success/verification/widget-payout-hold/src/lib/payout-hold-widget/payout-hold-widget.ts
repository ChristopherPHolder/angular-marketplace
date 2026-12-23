import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CertificateRow } from '@marketplace/entities/certificate/ui';
import { VerificationStore } from '@marketplace/seller-success/verification/data-access';
import {
  PayoutHoldOptions,
  readPayoutHoldOptions,
} from '../payout-hold-options';

/** Proof that is not accepted yet. */
@Component({
  selector: 'seller-success-payout-hold-widget',
  imports: [
    Arrangement,
    CertificateRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './payout-hold-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((certificates.hasValue() && !certificates.value().items.length))`,
  },
})
export class PayoutHoldWidget {
  private readonly widget = injectWidget<PayoutHoldOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(VerificationStore);
  protected readonly options = readPayoutHoldOptions(this.widget.options);
  protected readonly certificates = this.store.list(() => ({
    sort: 'issuedAt',
    filters: { status: 'pending' },
    pageSize: this.options.count,
  }));
}
