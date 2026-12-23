import { Component, inject } from '@angular/core';
import { IdentifiersStore } from '@marketplace/catalog-ops/identifiers/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CertificateRow } from '@marketplace/entities/certificate/ui';
import {
  FreeNumbersOptions,
  readFreeNumbersOptions,
} from '../free-numbers-options';

/** The licences the numbers come from. */
@Component({
  selector: 'catalog-ops-free-numbers-widget',
  imports: [
    Arrangement,
    CertificateRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './free-numbers-widget.html',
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
export class FreeNumbersWidget {
  private readonly widget = injectWidget<FreeNumbersOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(IdentifiersStore);
  protected readonly options = readFreeNumbersOptions(this.widget.options);
  protected readonly certificates = this.store.certificates(() => ({
    sort: 'expiresAt',
    filters: { status: 'valid' },
    pageSize: this.options.count,
  }));
}
