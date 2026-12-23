import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { MessageTemplateRow } from '@marketplace/entities/message-template/ui';
import { MacrosStore } from '@marketplace/helpdesk/macros/data-access';
import {
  TopRepliesOptions,
  readTopRepliesOptions,
} from '../top-replies-options';

/** Saved answers that are in use. */
@Component({
  selector: 'helpdesk-top-replies-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    MessageTemplateRow,
    TextPipe,
  ],
  templateUrl: './top-replies-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((messageTemplates.hasValue() && !messageTemplates.value().items.length))`,
  },
})
export class TopRepliesWidget {
  private readonly widget = injectWidget<TopRepliesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(MacrosStore);
  protected readonly options = readTopRepliesOptions(this.widget.options);
  protected readonly messageTemplates = this.store.list(() => ({
    sort: '-sent',
    filters: { status: 'active' },
    pageSize: this.options.count,
  }));
}
