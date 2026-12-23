import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { UserCard } from '@marketplace/entities/user/ui';
import { AccountRiskStore } from '@marketplace/trust-safety/account-risk/data-access';
import {
  BlockedLoginsOptions,
  readBlockedLoginsOptions,
} from '../blocked-logins-options';

/** People who can’t sign in at the moment. */
@Component({
  selector: 'trust-safety-blocked-logins-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
    UserCard,
  ],
  templateUrl: './blocked-logins-widget.html',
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
export class BlockedLoginsWidget {
  private readonly widget = injectWidget<BlockedLoginsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AccountRiskStore);
  protected readonly options = readBlockedLoginsOptions(this.widget.options);
  protected readonly users = this.store.list(() => ({
    filters: { status: 'blocked' },
    pageSize: this.options.count,
  }));
}
