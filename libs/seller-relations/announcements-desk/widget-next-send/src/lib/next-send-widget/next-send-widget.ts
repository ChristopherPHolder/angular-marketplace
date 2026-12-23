import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { MessageTemplateRow } from '@marketplace/entities/message-template/ui';
import { AnnouncementsDeskStore } from '@marketplace/seller-relations/announcements-desk/data-access';
import { NextSendOptions, readNextSendOptions } from '../next-send-options';

/** Messages that are written and wait for their turn. */
@Component({
  selector: 'seller-relations-next-send-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    MessageTemplateRow,
    TextPipe,
  ],
  templateUrl: './next-send-widget.html',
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
export class NextSendWidget {
  private readonly widget = injectWidget<NextSendOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AnnouncementsDeskStore);
  protected readonly options = readNextSendOptions(this.widget.options);
  protected readonly messageTemplates = this.store.list(() => ({
    sort: '-updatedAt',
    filters: { status: 'review' },
    pageSize: this.options.count,
  }));
}
