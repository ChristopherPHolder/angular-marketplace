import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SubscriptionRow } from '@marketplace/entities/subscription/ui';
import { HomeStore } from '@marketplace/recurring/home/data-access';
import {
  NewThisWeekOptions,
  readNewThisWeekOptions,
} from '../new-this-week-options';

/** Who signed up last. */
@Component({
  selector: 'recurring-new-this-week-widget',
  imports: [EmptyState, ErrorMessage, LoadingState, SubscriptionRow, TextPipe],
  templateUrl: './new-this-week-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((subscriptions.hasValue() && !subscriptions.value().items.length))`,
  },
})
export class NewThisWeekWidget {
  private readonly widget = injectWidget<NewThisWeekOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  protected readonly options = readNewThisWeekOptions(this.widget.options);
  protected readonly subscriptions = this.store.list(() => ({
    sort: '-startedAt',
    pageSize: this.options.count,
  }));
}
