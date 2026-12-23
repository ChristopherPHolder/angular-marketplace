import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { UserRow } from '@marketplace/entities/user/ui';
import { ResourcesStore } from '@marketplace/projects/resources/data-access';
import {
  UpcomingLeaveOptions,
  readUpcomingLeaveOptions,
} from '../upcoming-leave-options';

/** People who were invited and come later. */
@Component({
  selector: 'projects-upcoming-leave-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
    UserRow,
  ],
  templateUrl: './upcoming-leave-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((users.hasValue() && !users.value().items.length))`,
  },
})
export class UpcomingLeaveWidget {
  private readonly widget = injectWidget<UpcomingLeaveOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ResourcesStore);
  protected readonly options = readUpcomingLeaveOptions(this.widget.options);
  protected readonly users = this.store.list(() => ({
    sort: 'name',
    filters: { status: 'invited' },
    pageSize: this.options.count,
  }));
}
