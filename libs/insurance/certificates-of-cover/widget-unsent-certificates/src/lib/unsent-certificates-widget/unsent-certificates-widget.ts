import { Component, inject } from '@angular/core';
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
import { CERTIFICATE_KIND_OPTIONS } from '@marketplace/entities/certificate/model';
import {
  CertificateLabel,
  CertificateTitlePipe,
} from '@marketplace/entities/certificate/ui';
import { CertificatesOfCoverStore } from '@marketplace/insurance/certificates-of-cover/data-access';
import {
  UnsentCertificatesOptions,
  readUnsentCertificatesOptions,
} from '../unsent-certificates-options';

/** Proofs of cover still to be sent. */
@Component({
  selector: 'insurance-unsent-certificates-widget',
  imports: [
    CertificateLabel,
    CertificateTitlePipe,
    ChoicePipe,
    DatePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './unsent-certificates-widget.html',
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
export class UnsentCertificatesWidget {
  private readonly widget = injectWidget<UnsentCertificatesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CertificatesOfCoverStore);
  protected readonly options = readUnsentCertificatesOptions(
    this.widget.options,
  );
  protected readonly certificates = this.store.list(() => ({
    sort: 'issuedAt',
    filters: { status: 'pending' },
    pageSize: this.options.count,
  }));
  protected readonly kindOptions = CERTIFICATE_KIND_OPTIONS;
}
