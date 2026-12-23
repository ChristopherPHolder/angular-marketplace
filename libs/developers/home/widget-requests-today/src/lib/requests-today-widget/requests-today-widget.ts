import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { HomeStore } from '@marketplace/developers/home/data-access';
import { ApiRequestCard } from '@marketplace/entities/api-request/ui';
import {
  RequestsTodayOptions,
  readRequestsTodayOptions,
} from '../requests-today-options';

/** The latest calls to the interface. */
@Component({
  selector: 'developers-requests-today-widget',
  imports: [
    ApiRequestCard,
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './requests-today-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((apiRequests.hasValue() && !apiRequests.value().items.length))`,
  },
})
export class RequestsTodayWidget {
  private readonly widget = injectWidget<RequestsTodayOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  protected readonly options = readRequestsTodayOptions(this.widget.options);
  protected readonly apiRequests = this.store.apiRequests(() => ({
    sort: '-at',
    pageSize: this.options.count,
  }));
}
