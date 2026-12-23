import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { UserRow } from '@marketplace/entities/user/ui';
import { DelegationsStore } from '@marketplace/organization/delegations/data-access';
import {
  StartingSoonOptions,
  readStartingSoonOptions,
} from '../starting-soon-options';

/** People who could take over a delegation. */
@Component({
  selector: 'organization-starting-soon-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
    UserRow,
  ],
  templateUrl: './starting-soon-widget.html',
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
export class StartingSoonWidget {
  private readonly widget = injectWidget<StartingSoonOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(DelegationsStore);
  protected readonly options = readStartingSoonOptions(this.widget.options);
  protected readonly users = this.store.list(() => ({
    sort: '-joinedAt',
    pageSize: this.options.count,
  }));
}
