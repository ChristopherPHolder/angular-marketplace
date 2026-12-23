import { Component, inject } from '@angular/core';
import { NameChecksStore } from '@marketplace/compliance/name-checks/data-access';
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
  HitsToCheckOptions,
  readHitsToCheckOptions,
} from '../hits-to-check-options';

/** Names that look like one on a list, waiting for a person to decide. */
@Component({
  selector: 'compliance-hits-to-check-widget',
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
  templateUrl: './hits-to-check-widget.html',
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
export class HitsToCheckWidget {
  private readonly widget = injectWidget<HitsToCheckOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(NameChecksStore);
  protected readonly options = readHitsToCheckOptions(this.widget.options);
  protected readonly cases = this.store.list(() => ({
    sort: 'openedAt',
    filters: { status: 'new' },
    pageSize: this.options.count,
  }));
  protected readonly topicOptions = CASE_TOPIC_OPTIONS;
}
