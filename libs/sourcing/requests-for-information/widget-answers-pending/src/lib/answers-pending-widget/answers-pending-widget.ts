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
import { RequestsForInformationStore } from '@marketplace/sourcing/requests-for-information/data-access';
import {
  AnswersPendingOptions,
  readAnswersPendingOptions,
} from '../answers-pending-options';

/** Questionnaires that are open. */
@Component({
  selector: 'sourcing-answers-pending-widget',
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
  templateUrl: './answers-pending-widget.html',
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
export class AnswersPendingWidget {
  private readonly widget = injectWidget<AnswersPendingOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RequestsForInformationStore);
  protected readonly options = readAnswersPendingOptions(this.widget.options);
  protected readonly forms = this.store.list(() => ({
    sort: 'closesAt',
    filters: { status: 'open' },
    pageSize: this.options.count,
  }));
  protected readonly kindOptions = FORM_KIND_OPTIONS;
}
