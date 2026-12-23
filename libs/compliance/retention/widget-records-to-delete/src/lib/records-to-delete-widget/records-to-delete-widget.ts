import { Component, inject } from '@angular/core';
import { RetentionStore } from '@marketplace/compliance/retention/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { DOCUMENT_KIND_OPTIONS } from '@marketplace/entities/document/model';
import {
  DocumentLabel,
  DocumentTitlePipe,
} from '@marketplace/entities/document/ui';
import {
  RecordsToDeleteOptions,
  readRecordsToDeleteOptions,
} from '../records-to-delete-options';

/** Records whose time is up, the longest overdue first. */
@Component({
  selector: 'compliance-records-to-delete-widget',
  imports: [
    ChoicePipe,
    DocumentLabel,
    DocumentTitlePipe,
    EmptyState,
    ErrorMessage,
    LoadingState,
    MoneyPipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './records-to-delete-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((documents.hasValue() && !documents.value().items.length))`,
  },
})
export class RecordsToDeleteWidget {
  private readonly widget = injectWidget<RecordsToDeleteOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RetentionStore);
  protected readonly options = readRecordsToDeleteOptions(this.widget.options);
  protected readonly documents = this.store.list(() => ({
    sort: 'keepUntil',
    filters: { status: 'expired' },
    pageSize: this.options.count,
  }));
  protected readonly kindOptions = DOCUMENT_KIND_OPTIONS;
}
