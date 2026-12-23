import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { DocumentRow } from '@marketplace/entities/document/ui';
import { CustomsPapersStore } from '@marketplace/shipping-desk/customs-papers/data-access';
import {
  MissingCodesOptions,
  readMissingCodesOptions,
} from '../missing-codes-options';

/** Drafts that miss a code. */
@Component({
  selector: 'shipping-desk-missing-codes-widget',
  imports: [DocumentRow, EmptyState, ErrorMessage, LoadingState, TextPipe],
  templateUrl: './missing-codes-widget.html',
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
    .items {
      display: grid;
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .items {
      gap: 0;
      font-size: 0.875rem;
    }
    li {
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((documents.hasValue() && !documents.value().items.length))`,
  },
})
export class MissingCodesWidget {
  private readonly widget = injectWidget<MissingCodesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CustomsPapersStore);
  protected readonly options = readMissingCodesOptions(this.widget.options);
  protected readonly documents = this.store.list(() => ({
    sort: '-updatedAt',
    filters: { status: 'draft' },
    pageSize: this.options.count,
  }));
}
