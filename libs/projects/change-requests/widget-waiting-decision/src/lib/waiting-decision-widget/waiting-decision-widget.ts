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
import { FORM_KIND_OPTIONS } from '@marketplace/entities/form/model';
import { FormLabel, FormTitlePipe } from '@marketplace/entities/form/ui';
import { ChangeRequestsStore } from '@marketplace/projects/change-requests/data-access';
import {
  WaitingDecisionOptions,
  readWaitingDecisionOptions,
} from '../waiting-decision-options';

/** Change requests that are still open. */
@Component({
  selector: 'projects-waiting-decision-widget',
  imports: [
    ChoicePipe,
    DatePipe,
    EmptyState,
    ErrorMessage,
    FormLabel,
    FormTitlePipe,
    Link,
    LoadingState,
    MarketLink,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './waiting-decision-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((forms.hasValue() && !forms.value().items.length))`,
  },
})
export class WaitingDecisionWidget {
  private readonly widget = injectWidget<WaitingDecisionOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ChangeRequestsStore);
  protected readonly options = readWaitingDecisionOptions(this.widget.options);
  protected readonly forms = this.store.list(() => ({
    sort: '-updatedAt',
    filters: { status: 'open' },
    pageSize: this.options.count,
  }));
  protected readonly kindOptions = FORM_KIND_OPTIONS;
}
