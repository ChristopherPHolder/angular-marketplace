import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { TimeEntryRow } from '@marketplace/entities/time-entry/ui';
import { TimeOnProjectsStore } from '@marketplace/projects/time-on-projects/data-access';
import {
  UnloggedDaysOptions,
  readUnloggedDaysOptions,
} from '../unlogged-days-options';

/** Time that is running and not yet written down. */
@Component({
  selector: 'projects-unlogged-days-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
    TimeEntryRow,
  ],
  templateUrl: './unlogged-days-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((timeEntries.hasValue() && !timeEntries.value().items.length))`,
  },
})
export class UnloggedDaysWidget {
  private readonly widget = injectWidget<UnloggedDaysOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TimeOnProjectsStore);
  protected readonly options = readUnloggedDaysOptions(this.widget.options);
  protected readonly timeEntries = this.store.list(() => ({
    sort: 'startedAt',
    filters: { status: 'running' },
    pageSize: this.options.count,
  }));
}
