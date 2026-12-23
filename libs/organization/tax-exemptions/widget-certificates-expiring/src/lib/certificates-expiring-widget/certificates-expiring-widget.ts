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
  CertificatesExpiringOptions,
  readCertificatesExpiringOptions,
} from '../certificates-expiring-options';

/** Tax certificates to renew, the soonest first. */
@Component({
  selector: 'organization-certificates-expiring-widget',
  imports: [
    Arrangement,
    CertificateRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './certificates-expiring-widget.html',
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
export class CertificatesExpiringWidget {
  private readonly widget = injectWidget<CertificatesExpiringOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TaxExemptionsStore);
  protected readonly options = readCertificatesExpiringOptions(
    this.widget.options,
  );
  protected readonly certificates = this.store.list(() => ({
    sort: 'expiresAt',
    filters: { status: 'valid' },
    pageSize: this.options.count,
  }));
}
