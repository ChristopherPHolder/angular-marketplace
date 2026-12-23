import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CertificateRow } from '@marketplace/entities/certificate/ui';
import { TaxExemptionsStore } from '@marketplace/organization/tax-exemptions/data-access';
import {
  ReviewStateOptions,
  readReviewStateOptions,
} from '../review-state-options';

/** Certificates sent in and not yet accepted. */
@Component({
  selector: 'organization-review-state-widget',
  imports: [
    Arrangement,
    CertificateRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './review-state-widget.html',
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
export class ReviewStateWidget {
  private readonly widget = injectWidget<ReviewStateOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TaxExemptionsStore);
  protected readonly options = readReviewStateOptions(this.widget.options);
  protected readonly certificates = this.store.list(() => ({
    sort: 'issuedAt',
    filters: { status: 'pending' },
    pageSize: this.options.count,
  }));
}
