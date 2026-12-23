import { Component, inject } from '@angular/core';
import { HomeStore } from '@marketplace/automation/home/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { WorkflowCard } from '@marketplace/entities/workflow/ui';
import { TimeSavedOptions, readTimeSavedOptions } from '../time-saved-options';

/** The workflows that save the most time. */
@Component({
  selector: 'automation-time-saved-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
    WorkflowCard,
  ],
  templateUrl: './time-saved-widget.html',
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
export class TimeSavedWidget {
  private readonly widget = injectWidget<TimeSavedOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  protected readonly options = readTimeSavedOptions(this.widget.options);
  protected readonly workflows = this.store.list(() => ({
    sort: '-minutesSaved',
    filters: { status: 'on' },
    pageSize: this.options.count,
  }));
}
