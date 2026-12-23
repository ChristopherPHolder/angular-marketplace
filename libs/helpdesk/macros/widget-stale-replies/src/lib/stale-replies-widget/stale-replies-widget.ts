import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { MessageTemplateRow } from '@marketplace/entities/message-template/ui';
import { MacrosStore } from '@marketplace/helpdesk/macros/data-access';
import {
  StaleRepliesOptions,
  readStaleRepliesOptions,
} from '../stale-replies-options';

/** Saved answers that were set aside. */
@Component({
  selector: 'helpdesk-stale-replies-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    MessageTemplateRow,
    TextPipe,
  ],
  templateUrl: './stale-replies-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((messageTemplates.hasValue() && !messageTemplates.value().items.length))`,
  },
})
export class StaleRepliesWidget {
  private readonly widget = injectWidget<StaleRepliesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(MacrosStore);
  protected readonly options = readStaleRepliesOptions(this.widget.options);
  protected readonly messageTemplates = this.store.list(() => ({
    sort: 'updatedAt',
    filters: { status: 'paused' },
    pageSize: this.options.count,
  }));
}
