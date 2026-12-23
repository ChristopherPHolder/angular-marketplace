import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { DocumentRow } from '@marketplace/entities/document/ui';
import { NoticesStore } from '@marketplace/trust-safety/notices/data-access';
import {
  PendingRepliesOptions,
  readPendingRepliesOptions,
} from '../pending-replies-options';

/** Answers that are written but not yet sent. */
@Component({
  selector: 'trust-safety-pending-replies-widget',
  imports: [
    Arrangement,
    DocumentRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './pending-replies-widget.html',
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
export class PendingRepliesWidget {
  private readonly widget = injectWidget<PendingRepliesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(NoticesStore);
  protected readonly options = readPendingRepliesOptions(this.widget.options);
  protected readonly documents = this.store.documents(() => ({
    sort: '-updatedAt',
    filters: { status: 'draft' },
    pageSize: this.options.count,
  }));
}
