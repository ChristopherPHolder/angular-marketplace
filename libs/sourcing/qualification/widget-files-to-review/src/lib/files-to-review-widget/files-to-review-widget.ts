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
import { QualificationStore } from '@marketplace/sourcing/qualification/data-access';
import {
  FilesToReviewOptions,
  readFilesToReviewOptions,
} from '../files-to-review-options';

/** Certificates that were uploaded and not checked. */
@Component({
  selector: 'sourcing-files-to-review-widget',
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
  templateUrl: './files-to-review-widget.html',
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
export class FilesToReviewWidget {
  private readonly widget = injectWidget<FilesToReviewOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(QualificationStore);
  protected readonly options = readFilesToReviewOptions(this.widget.options);
  protected readonly certificates = this.store.certificates(() => ({
    sort: 'issuedAt',
    filters: { status: 'pending' },
    pageSize: this.options.count,
  }));
  protected readonly kindOptions = CERTIFICATE_KIND_OPTIONS;
}
