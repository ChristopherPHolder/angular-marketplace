import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RoleCard } from '@marketplace/entities/role/ui';
import { AccessRequestsStore } from '@marketplace/identity/access-requests/data-access';
import { MyAccessOptions, readMyAccessOptions } from '../my-access-options';

/** The roles in use and what each is for. */
@Component({
  selector: 'identity-my-access-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    RoleCard,
    TextPipe,
  ],
  templateUrl: './my-access-widget.html',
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
export class MyAccessWidget {
  private readonly widget = injectWidget<MyAccessOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AccessRequestsStore);
  protected readonly options = readMyAccessOptions(this.widget.options);
  protected readonly roles = this.store.roles(() => ({
    sort: 'name',
    filters: { status: 'active' },
    pageSize: this.options.count,
  }));
}
