import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { DocumentRow } from '@marketplace/entities/document/ui';
import { AccountDocumentsStore } from '@marketplace/organization/account-documents/data-access';
import {
  SignatureRequestsOptions,
  readSignatureRequestsOptions,
} from '../signature-requests-options';

/** Documents somebody has to look at and sign. */
@Component({
  selector: 'organization-signature-requests-widget',
  imports: [
    Arrangement,
    DocumentRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './signature-requests-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((documents.hasValue() && !documents.value().items.length))`,
  },
})
export class SignatureRequestsWidget {
  private readonly widget = injectWidget<SignatureRequestsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AccountDocumentsStore);
  protected readonly options = readSignatureRequestsOptions(
    this.widget.options,
  );
  protected readonly documents = this.store.list(() => ({
    sort: 'updatedAt',
    filters: { status: 'review' },
    pageSize: this.options.count,
  }));
}
