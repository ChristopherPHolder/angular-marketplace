import { Component, inject } from '@angular/core';
import { SchedulesStore } from '@marketplace/automation/schedules/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { WorkflowCard } from '@marketplace/entities/workflow/ui';
import { NextRunsOptions, readNextRunsOptions } from '../next-runs-options';

/** The workflows that are switched on. */
@Component({
  selector: 'automation-next-runs-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
    WorkflowCard,
  ],
  templateUrl: './next-runs-widget.html',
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
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((workflows.hasValue() && !workflows.value().items.length))`,
  },
})
export class NextRunsWidget {
  private readonly widget = injectWidget<NextRunsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SchedulesStore);
  protected readonly options = readNextRunsOptions(this.widget.options);
  protected readonly workflows = this.store.list(() => ({
    filters: { status: 'on' },
    pageSize: this.options.count,
  }));
}
