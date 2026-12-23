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
import { TargetsStore } from '@marketplace/reporting/targets/data-access';
import { OffTrackOptions, readOffTrackOptions } from '../off-track-options';

/** Targets that are in danger. */
@Component({
  selector: 'reporting-off-track-widget',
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
  templateUrl: './off-track-widget.html',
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
export class OffTrackWidget {
  private readonly widget = injectWidget<OffTrackOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TargetsStore);
  protected readonly options = readOffTrackOptions(this.widget.options);
  protected readonly goals = this.store.list(() => ({
    sort: 'dueAt',
    filters: { status: 'at-risk' },
    pageSize: this.options.count,
  }));
}
