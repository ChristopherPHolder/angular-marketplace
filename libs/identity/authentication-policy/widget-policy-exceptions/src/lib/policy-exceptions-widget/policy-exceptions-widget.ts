import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import {
  ChoicePipe,
  DatePipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { Link } from '@marketplace/design-system/link';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Table, TableContainer } from '@marketplace/design-system/table';
import { POLICY_AREA_OPTIONS } from '@marketplace/entities/policy/model';
import { PolicyLabel, PolicyTitlePipe } from '@marketplace/entities/policy/ui';
import { AuthenticationPolicyStore } from '@marketplace/identity/authentication-policy/data-access';
import {
  PolicyExceptionsOptions,
  readPolicyExceptionsOptions,
} from '../policy-exceptions-options';

/** Security policies not yet in force everywhere. */
@Component({
  selector: 'identity-policy-exceptions-widget',
  imports: [
    ChoicePipe,
    DatePipe,
    EmptyState,
    ErrorMessage,
    Link,
    LoadingState,
    MarketLink,
    PolicyLabel,
    PolicyTitlePipe,
    Table,
    TableContainer,
    TextPipe,
  ],
  templateUrl: './policy-exceptions-widget.html',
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
    tbody th {
      font-weight: 600;
      text-align: start;
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((policies.hasValue() && !policies.value().items.length))`,
  },
})
export class PolicyExceptionsWidget {
  private readonly widget = injectWidget<PolicyExceptionsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AuthenticationPolicyStore);
  protected readonly options = readPolicyExceptionsOptions(this.widget.options);
  protected readonly policies = this.store.list(() => ({
    filters: { status: 'review' },
    pageSize: this.options.count,
  }));
  protected readonly areaOptions = POLICY_AREA_OPTIONS;
}
