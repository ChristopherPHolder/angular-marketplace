import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { UserCard } from '@marketplace/entities/user/ui';
import { AgentsStore } from '@marketplace/helpdesk/agents/data-access';
import { OnDutyOptions, readOnDutyOptions } from '../on-duty-options';

/** The people who answer right now. */
@Component({
  selector: 'helpdesk-on-duty-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
    UserCard,
  ],
  templateUrl: './on-duty-widget.html',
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
export class OnDutyWidget {
  private readonly widget = injectWidget<OnDutyOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AgentsStore);
  protected readonly options = readOnDutyOptions(this.widget.options);
  protected readonly users = this.store.list(() => ({
    sort: 'name',
    filters: { status: 'active' },
    pageSize: this.options.count,
  }));
}
