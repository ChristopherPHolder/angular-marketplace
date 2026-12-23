import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { CONVERSATION_KIND_OPTIONS } from '@marketplace/entities/conversation/model';
import {
  ConversationLabel,
  ConversationTitlePipe,
} from '@marketplace/entities/conversation/ui';
import { CommentaryStore } from '@marketplace/reporting/commentary/data-access';
import {
  LatestNotesOptions,
  readLatestNotesOptions,
} from '../latest-notes-options';

/** What was said about the numbers lately. */
@Component({
  selector: 'reporting-latest-notes-widget',
  imports: [
    ChoicePipe,
    ConversationLabel,
    ConversationTitlePipe,
    DatePipe,
    EmptyState,
    ErrorMessage,
    LoadingState,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './latest-notes-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((conversations.hasValue() && !conversations.value().items.length))`,
  },
})
export class LatestNotesWidget {
  private readonly widget = injectWidget<LatestNotesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CommentaryStore);
  protected readonly options = readLatestNotesOptions(this.widget.options);
  protected readonly conversations = this.store.conversations(() => ({
    sort: '-lastMessageAt',
    pageSize: this.options.count,
  }));
  protected readonly kindOptions = CONVERSATION_KIND_OPTIONS;
}
