import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { RequestLogStore } from '@marketplace/developers/request-log/data-access';
import { ApiRequestCard } from '@marketplace/entities/api-request/ui';
import { ErrorRateOptions, readErrorRateOptions } from '../error-rate-options';

/** The calls that took longest to answer. */
@Component({
  selector: 'developers-error-rate-widget',
  imports: [
    ApiRequestCard,
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
  ],
  templateUrl: './error-rate-widget.html',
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
export class ErrorRateWidget {
  private readonly widget = injectWidget<ErrorRateOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RequestLogStore);
  protected readonly options = readErrorRateOptions(this.widget.options);
  protected readonly apiRequests = this.store.list(() => ({
    sort: '-milliseconds',
    pageSize: this.options.count,
  }));
}
