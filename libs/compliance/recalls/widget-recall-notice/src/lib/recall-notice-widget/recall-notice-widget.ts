import { Component, inject } from '@angular/core';
import { RecallsStore } from '@marketplace/compliance/recalls/data-access';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RecallRow } from '@marketplace/entities/recall/ui';
import {
  RecallNoticeOptions,
  readRecallNoticeOptions,
} from '../recall-notice-options';

/** Recalls that are running, so nobody sells what has to come back. */
@Component({
  selector: 'compliance-recall-notice-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    RecallRow,
    TextPipe,
  ],
  templateUrl: './recall-notice-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((recalls.hasValue() && !recalls.value().items.length))`,
  },
})
export class RecallNoticeWidget {
  private readonly widget = injectWidget<RecallNoticeOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RecallsStore);
  protected readonly options = readRecallNoticeOptions(this.widget.options);
  protected readonly recalls = this.store.list(() => ({
    sort: '-startedAt',
    filters: { status: 'open' },
    pageSize: this.options.count,
  }));
}
