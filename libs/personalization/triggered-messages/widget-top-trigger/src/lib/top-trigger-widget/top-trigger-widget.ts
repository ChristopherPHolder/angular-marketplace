import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { MESSAGE_TEMPLATE_PURPOSE_OPTIONS } from '@marketplace/entities/message-template/model';
import {
  MessageTemplateLabel,
  MessageTemplateTitlePipe,
} from '@marketplace/entities/message-template/ui';
import { TriggeredMessagesStore } from '@marketplace/personalization/triggered-messages/data-access';
import {
  TopTriggerOptions,
  readTopTriggerOptions,
} from '../top-trigger-options';

/** The messages sent most. */
@Component({
  selector: 'personalization-top-trigger-widget',
  imports: [
    ChoicePipe,
    DatePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    MessageTemplateLabel,
    MessageTemplateTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './top-trigger-widget.html',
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
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((messageTemplates.hasValue() && !messageTemplates.value().items.length))`,
  },
})
export class TopTriggerWidget {
  private readonly widget = injectWidget<TopTriggerOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TriggeredMessagesStore);
  protected readonly options = readTopTriggerOptions(this.widget.options);
  protected readonly messageTemplates = this.store.list(() => ({
    sort: '-sent',
    filters: { status: 'active' },
    pageSize: this.options.count,
  }));
  protected readonly purposeOptions = MESSAGE_TEMPLATE_PURPOSE_OPTIONS;
}
