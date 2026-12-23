import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RoleCard } from '@marketplace/entities/role/ui';
import { QueuesStore } from '@marketplace/helpdesk/queues/data-access';
import {
  AgentsFreeOptions,
  readAgentsFreeOptions,
} from '../agents-free-options';

/** Roles whose people can take on work. */
@Component({
  selector: 'helpdesk-agents-free-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    RoleCard,
    TextPipe,
  ],
  templateUrl: './agents-free-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((roles.hasValue() && !roles.value().items.length))`,
  },
})
export class AgentsFreeWidget {
  private readonly widget = injectWidget<AgentsFreeOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(QueuesStore);
  protected readonly options = readAgentsFreeOptions(this.widget.options);
  protected readonly roles = this.store.list(() => ({
    sort: 'name',
    filters: { status: 'active' },
    pageSize: this.options.count,
  }));
}
