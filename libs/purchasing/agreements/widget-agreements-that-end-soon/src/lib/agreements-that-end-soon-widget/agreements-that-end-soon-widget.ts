import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { DocumentRow } from '@marketplace/entities/document/ui';
import { AgreementsStore } from '@marketplace/purchasing/agreements/data-access';
import {
  AgreementsThatEndSoonOptions,
  readAgreementsThatEndSoonOptions,
} from '../agreements-that-end-soon-options';

/** Agreements to renew or end, the next first. */
@Component({
  selector: 'purchasing-agreements-that-end-soon-widget',
  imports: [
    Arrangement,
    DocumentRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './agreements-that-end-soon-widget.html',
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
export class AgreementsThatEndSoonWidget {
  private readonly widget = injectWidget<AgreementsThatEndSoonOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AgreementsStore);
  protected readonly options = readAgreementsThatEndSoonOptions(
    this.widget.options,
  );
  protected readonly documents = this.store.list(() => ({
    sort: 'endsAt',
    filters: { kind: 'contract', status: 'final' },
    pageSize: this.options.count,
  }));
}
