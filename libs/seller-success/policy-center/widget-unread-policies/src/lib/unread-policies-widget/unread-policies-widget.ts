import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { PolicyRow } from '@marketplace/entities/policy/ui';
import { PolicyCenterStore } from '@marketplace/seller-success/policy-center/data-access';
import {
  UnreadPoliciesOptions,
  readUnreadPoliciesOptions,
} from '../unread-policies-options';

/** The rules that are in force. */
@Component({
  selector: 'seller-success-unread-policies-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    PolicyRow,
    TextPipe,
  ],
  templateUrl: './unread-policies-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((policies.hasValue() && !policies.value().items.length))`,
  },
})
export class UnreadPoliciesWidget {
  private readonly widget = injectWidget<UnreadPoliciesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PolicyCenterStore);
  protected readonly options = readUnreadPoliciesOptions(this.widget.options);
  protected readonly policies = this.store.list(() => ({
    sort: 'title',
    filters: { status: 'published' },
    pageSize: this.options.count,
  }));
}
