import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { TradeAgreementsStore } from '@marketplace/cross-border/trade-agreements/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { DocumentRow } from '@marketplace/entities/document/ui';
import {
  MissingProofsOptions,
  readMissingProofsOptions,
} from '../missing-proofs-options';

/** Proofs of origin that are not final. */
@Component({
  selector: 'cross-border-missing-proofs-widget',
  imports: [
    Arrangement,
    DocumentRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './missing-proofs-widget.html',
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
export class MissingProofsWidget {
  private readonly widget = injectWidget<MissingProofsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TradeAgreementsStore);
  protected readonly options = readMissingProofsOptions(this.widget.options);
  protected readonly documents = this.store.list(() => ({
    sort: 'updatedAt',
    filters: { status: 'draft' },
    pageSize: this.options.count,
  }));
}
