import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { FollowUpsStore } from '@marketplace/customers/follow-ups/data-access';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { TaskRow } from '@marketplace/entities/task/ui';
import {
  FollowUpsDueOptions,
  readFollowUpsDueOptions,
} from '../follow-ups-due-options';

/** Who was promised to hear from somebody, the soonest first. */
@Component({
  selector: 'customers-follow-ups-due-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TaskRow,
    TextPipe,
  ],
  templateUrl: './follow-ups-due-widget.html',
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
export class FollowUpsDueWidget {
  private readonly widget = injectWidget<FollowUpsDueOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(FollowUpsStore);
  protected readonly options = readFollowUpsDueOptions(this.widget.options);
  protected readonly tasks = this.store.list(() => ({
    sort: 'dueAt',
    filters: { kind: 'follow-up' },
    pageSize: this.options.count,
  }));
}
