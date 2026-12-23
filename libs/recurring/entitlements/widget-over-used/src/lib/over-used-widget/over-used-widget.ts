import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { UserRow } from '@marketplace/entities/user/ui';
import { EntitlementsStore } from '@marketplace/recurring/entitlements/data-access';
import { OverUsedOptions, readOverUsedOptions } from '../over-used-options';

/** People who bought the most. */
@Component({
  selector: 'recurring-over-used-widget',
  imports: [EmptyState, ErrorMessage, LoadingState, TextPipe, UserRow],
  templateUrl: './over-used-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((users.hasValue() && !users.value().items.length))`,
  },
})
export class OverUsedWidget {
  private readonly widget = injectWidget<OverUsedOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(EntitlementsStore);
  protected readonly options = readOverUsedOptions(this.widget.options);
  protected readonly users = this.store.users(() => ({
    sort: '-purchases',
    filters: { status: 'active' },
    pageSize: this.options.count,
  }));
}
