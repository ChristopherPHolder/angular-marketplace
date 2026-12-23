import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { DOCUMENT_KIND_OPTIONS } from '@marketplace/entities/document/model';
import {
  DocumentLabel,
  DocumentTitlePipe,
} from '@marketplace/entities/document/ui';
import { StandingInstructionsStore } from '@marketplace/organization/standing-instructions/data-access';
import {
  ActiveInstructionsOptions,
  readActiveInstructionsOptions,
} from '../active-instructions-options';

/** The agreed rules of the company that apply now. */
@Component({
  selector: 'organization-active-instructions-widget',
  imports: [
    ChoicePipe,
    DocumentLabel,
    DocumentTitlePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    MoneyPipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './active-instructions-widget.html',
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
export class ActiveInstructionsWidget {
  private readonly widget = injectWidget<ActiveInstructionsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(StandingInstructionsStore);
  protected readonly options = readActiveInstructionsOptions(
    this.widget.options,
  );
  protected readonly documents = this.store.documents(() => ({
    sort: '-updatedAt',
    filters: { status: 'final' },
    pageSize: this.options.count,
  }));
  protected readonly kindOptions = DOCUMENT_KIND_OPTIONS;
}
