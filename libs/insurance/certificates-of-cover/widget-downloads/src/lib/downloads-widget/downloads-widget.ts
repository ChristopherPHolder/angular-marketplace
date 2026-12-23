import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CertificateCard } from '@marketplace/entities/certificate/ui';
import { CertificatesOfCoverStore } from '@marketplace/insurance/certificates-of-cover/data-access';
import { DownloadsOptions, readDownloadsOptions } from '../downloads-options';

/** Certificates that are valid now. */
@Component({
  selector: 'insurance-downloads-widget',
  imports: [
    Arrangement,
    CertificateCard,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './downloads-widget.html',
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
export class DownloadsWidget {
  private readonly widget = injectWidget<DownloadsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CertificatesOfCoverStore);
  protected readonly options = readDownloadsOptions(this.widget.options);
  protected readonly certificates = this.store.list(() => ({
    sort: '-issuedAt',
    filters: { status: 'valid' },
    pageSize: this.options.count,
  }));
}
