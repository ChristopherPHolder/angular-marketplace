import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CertificateRow } from '@marketplace/entities/certificate/ui';
import { QualificationStore } from '@marketplace/sourcing/qualification/data-access';
import {
  ExpiringCertificatesOptions,
  readExpiringCertificatesOptions,
} from '../expiring-certificates-options';

/** Proof to ask for again, the soonest first. */
@Component({
  selector: 'sourcing-expiring-certificates-widget',
  imports: [
    Arrangement,
    CertificateRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './expiring-certificates-widget.html',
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
export class ExpiringCertificatesWidget {
  private readonly widget = injectWidget<ExpiringCertificatesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(QualificationStore);
  protected readonly options = readExpiringCertificatesOptions(
    this.widget.options,
  );
  protected readonly certificates = this.store.certificates(() => ({
    sort: 'expiresAt',
    filters: { status: 'valid' },
    pageSize: this.options.count,
  }));
}
