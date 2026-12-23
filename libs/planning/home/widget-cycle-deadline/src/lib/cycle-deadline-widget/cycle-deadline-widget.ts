import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PlanRow } from '@marketplace/entities/plan/ui';
import { HomeStore } from '@marketplace/planning/home/data-access';
import {
  CycleDeadlineOptions,
  readCycleDeadlineOptions,
} from '../cycle-deadline-options';

/** The draft cycles that still have to close. */
@Component({
  selector: 'planning-cycle-deadline-widget',
  imports: [EmptyState, ErrorMessage, LoadingState, PlanRow, TextPipe],
  templateUrl: './cycle-deadline-widget.html',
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
    .items {
      display: grid;
      gap: calc(var(--space) * 4);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .items {
      gap: 0;
      font-size: 0.875rem;
    }
    li {
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((plans.hasValue() && !plans.value().items.length))`,
  },
})
export class CycleDeadlineWidget {
  private readonly widget = injectWidget<CycleDeadlineOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  protected readonly options = readCycleDeadlineOptions(this.widget.options);
  protected readonly plans = this.store.list(() => ({
    sort: 'name',
    filters: { status: 'draft' },
    pageSize: this.options.count,
  }));
}
