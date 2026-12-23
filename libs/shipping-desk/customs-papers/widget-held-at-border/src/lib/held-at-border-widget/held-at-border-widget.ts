import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { DocumentRow } from '@marketplace/entities/document/ui';
import { CustomsPapersStore } from '@marketplace/shipping-desk/customs-papers/data-access';
import {
  HeldAtBorderOptions,
  readHeldAtBorderOptions,
} from '../held-at-border-options';

/** Papers that are still being checked. */
@Component({
  selector: 'shipping-desk-held-at-border-widget',
  imports: [
    Arrangement,
    DocumentRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './held-at-border-widget.html',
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
export class HeldAtBorderWidget {
  private readonly widget = injectWidget<HeldAtBorderOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CustomsPapersStore);
  protected readonly options = readHeldAtBorderOptions(this.widget.options);
  protected readonly documents = this.store.list(() => ({
    sort: 'updatedAt',
    filters: { status: 'review' },
    pageSize: this.options.count,
  }));
}
