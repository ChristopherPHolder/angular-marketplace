import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { CERTIFICATE_KIND_OPTIONS } from '@marketplace/entities/certificate/model';
import {
  CertificateLabel,
  CertificateTitlePipe,
} from '@marketplace/entities/certificate/ui';
import { TraderChecksStore } from '@marketplace/trust-safety/trader-checks/data-access';
import {
  ExpiringProofOptions,
  readExpiringProofOptions,
} from '../expiring-proof-options';

/** Proof that runs out soon, the earliest first. */
@Component({
  selector: 'trust-safety-expiring-proof-widget',
  imports: [
    CertificateLabel,
    CertificateTitlePipe,
    ChoicePipe,
    DatePipe,
    EmptyState,
    ErrorMessage,
    LoadingState,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './expiring-proof-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((certificates.hasValue() && !certificates.value().items.length))`,
  },
})
export class ExpiringProofWidget {
  private readonly widget = injectWidget<ExpiringProofOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TraderChecksStore);
  protected readonly options = readExpiringProofOptions(this.widget.options);
  protected readonly certificates = this.store.certificates(() => ({
    sort: 'expiresAt',
    filters: { status: 'valid' },
    pageSize: this.options.count,
  }));
  protected readonly kindOptions = CERTIFICATE_KIND_OPTIONS;
}
