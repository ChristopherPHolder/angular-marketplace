import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { ClaimRow } from '@marketplace/entities/claim/ui';
import { HomeStore } from '@marketplace/returns-center/home/data-access';
import {
  ReturnsTodayOptions,
  readReturnsTodayOptions,
} from '../returns-today-options';

/** The newest requests to send something back. */
@Component({
  selector: 'returns-center-returns-today-widget',
  imports: [
    Arrangement,
    ClaimRow,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './returns-today-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((claims.hasValue() && !claims.value().items.length))`,
  },
})
export class ReturnsTodayWidget {
  private readonly widget = injectWidget<ReturnsTodayOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  protected readonly options = readReturnsTodayOptions(this.widget.options);
  protected readonly claims = this.store.list(() => ({
    sort: '-openedAt',
    filters: { status: 'open' },
    pageSize: this.options.count,
  }));
}
