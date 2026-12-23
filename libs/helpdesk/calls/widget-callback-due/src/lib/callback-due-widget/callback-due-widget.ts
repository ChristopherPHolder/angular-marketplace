import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { CaseRow } from '@marketplace/entities/case/ui';
import { CallsStore } from '@marketplace/helpdesk/calls/data-access';
import {
  CallbackDueOptions,
  readCallbackDueOptions,
} from '../callback-due-options';

/** Cases where somebody has to phone. */
@Component({
  selector: 'helpdesk-callback-due-widget',
  imports: [
    Arrangement,
    CaseRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './callback-due-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((cases.hasValue() && !cases.value().items.length))`,
  },
})
export class CallbackDueWidget {
  private readonly widget = injectWidget<CallbackDueOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(CallsStore);
  protected readonly options = readCallbackDueOptions(this.widget.options);
  protected readonly cases = this.store.cases(() => ({
    sort: 'answerBy',
    filters: { status: 'waiting' },
    pageSize: this.options.count,
  }));
}
