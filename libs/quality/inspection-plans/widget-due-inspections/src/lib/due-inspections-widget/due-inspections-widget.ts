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
import { PLAN_PERIOD_OPTIONS } from '@marketplace/entities/plan/model';
import { PlanLabel, PlanTitlePipe } from '@marketplace/entities/plan/ui';
import { InspectionPlansStore } from '@marketplace/quality/inspection-plans/data-access';
import {
  DueInspectionsOptions,
  readDueInspectionsOptions,
} from '../due-inspections-options';

/** Inspection plans that are in use. */
@Component({
  selector: 'quality-due-inspections-widget',
  imports: [
    ChoicePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    MoneyPipe,
    PlanLabel,
    PlanTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './due-inspections-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((plans.hasValue() && !plans.value().items.length))`,
  },
})
export class DueInspectionsWidget {
  private readonly widget = injectWidget<DueInspectionsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(InspectionPlansStore);
  protected readonly options = readDueInspectionsOptions(this.widget.options);
  protected readonly plans = this.store.list(() => ({
    sort: 'name',
    filters: { status: 'offered' },
    pageSize: this.options.count,
  }));
  protected readonly periodOptions = PLAN_PERIOD_OPTIONS;
}
