import { Component, inject } from '@angular/core';
import { PrivacyRequestsStore } from '@marketplace/compliance/privacy-requests/data-access';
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
import { CASE_TOPIC_OPTIONS } from '@marketplace/entities/case/model';
import { CaseLabel, CaseTitlePipe } from '@marketplace/entities/case/ui';
import {
  PrivacyRequestsDueOptions,
  readPrivacyRequestsDueOptions,
} from '../privacy-requests-due-options';

/** Requests about somebody’s data, the one with the least time first. */
@Component({
  selector: 'compliance-privacy-requests-due-widget',
  imports: [
    CaseLabel,
    CaseTitlePipe,
    ChoicePipe,
    DatePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './privacy-requests-due-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((cases.hasValue() && !cases.value().items.length))`,
  },
})
export class PrivacyRequestsDueWidget {
  private readonly widget = injectWidget<PrivacyRequestsDueOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PrivacyRequestsStore);
  protected readonly options = readPrivacyRequestsDueOptions(
    this.widget.options,
  );
  protected readonly cases = this.store.list(() => ({
    sort: 'answerBy',
    filters: { status: 'open' },
    pageSize: this.options.count,
  }));
  protected readonly topicOptions = CASE_TOPIC_OPTIONS;
}
