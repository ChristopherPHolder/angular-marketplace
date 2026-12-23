import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { GoalLabel, GoalTitlePipe } from '@marketplace/entities/goal/ui';
import { QuotasStore } from '@marketplace/quoting/quotas/data-access';
import {
  TeamLeadersOptions,
  readTeamLeadersOptions,
} from '../team-leaders-options';

/** The targets with the highest progress. */
@Component({
  selector: 'quoting-team-leaders-widget',
  imports: [
    DatePipe,
    EmptyState,
    ErrorMessage,
    GoalLabel,
    GoalTitlePipe,
    Link,
    LoadingState,
    MarketLink,
    NumberPipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './team-leaders-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((goals.hasValue() && !goals.value().items.length))`,
  },
})
export class TeamLeadersWidget {
  private readonly widget = injectWidget<TeamLeadersOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(QuotasStore);
  protected readonly options = readTeamLeadersOptions(this.widget.options);
  protected readonly goals = this.store.list(() => ({
    sort: '-current',
    filters: { status: 'on-track' },
    pageSize: this.options.count,
  }));
}
