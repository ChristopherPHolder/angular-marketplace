import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CertificateRow } from '@marketplace/entities/certificate/ui';
import { ProductFootprintStore } from '@marketplace/sustainability/product-footprint/data-access';
import {
  ClaimsToCheckOptions,
  readClaimsToCheckOptions,
} from '../claims-to-check-options';

/** Proof that has not been looked at. */
@Component({
  selector: 'sustainability-claims-to-check-widget',
  imports: [
    Arrangement,
    CertificateRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './claims-to-check-widget.html',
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
export class ClaimsToCheckWidget {
  private readonly widget = injectWidget<ClaimsToCheckOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ProductFootprintStore);
  protected readonly options = readClaimsToCheckOptions(this.widget.options);
  protected readonly certificates = this.store.list(() => ({
    sort: 'expiresAt',
    filters: { status: 'pending' },
    pageSize: this.options.count,
  }));
}
