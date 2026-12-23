import { Component, inject } from '@angular/core';
import { PriceChangesStore } from '@marketplace/contract-pricing/price-changes/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { TaskRow } from '@marketplace/entities/task/ui';
import {
  ChangesThisWeekOptions,
  readChangesThisWeekOptions,
} from '../changes-this-week-options';

/** What has to be changed this week. */
@Component({
  selector: 'contract-pricing-changes-this-week-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TaskRow,
    TextPipe,
  ],
  templateUrl: './changes-this-week-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((tasks.hasValue() && !tasks.value().items.length))`,
  },
})
export class ChangesThisWeekWidget {
  private readonly widget = injectWidget<ChangesThisWeekOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(PriceChangesStore);
  protected readonly options = readChangesThisWeekOptions(this.widget.options);
  protected readonly tasks = this.store.tasks(() => ({
    sort: 'dueAt',
    filters: { status: 'open' },
    pageSize: this.options.count,
  }));
}
