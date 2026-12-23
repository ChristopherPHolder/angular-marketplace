import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SubscriptionRow } from '@marketplace/entities/subscription/ui';
import { TrialsStore } from '@marketplace/recurring/trials/data-access';
import {
  TrialsEndingOptions,
  readTrialsEndingOptions,
} from '../trials-ending-options';

/** Trials to reach out to, the soonest first. */
@Component({
  selector: 'recurring-trials-ending-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    SubscriptionRow,
    TextPipe,
  ],
  templateUrl: './trials-ending-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((subscriptions.hasValue() && !subscriptions.value().items.length))`,
  },
})
export class TrialsEndingWidget {
  private readonly widget = injectWidget<TrialsEndingOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TrialsStore);
  protected readonly options = readTrialsEndingOptions(this.widget.options);
  protected readonly subscriptions = this.store.list(() => ({
    sort: 'nextAt',
    filters: { status: 'trial' },
    pageSize: this.options.count,
  }));
}
