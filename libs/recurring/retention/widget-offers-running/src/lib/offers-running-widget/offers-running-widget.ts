import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SegmentRow } from '@marketplace/entities/segment/ui';
import { RetentionStore } from '@marketplace/recurring/retention/data-access';
import {
  OffersRunningOptions,
  readOffersRunningOptions,
} from '../offers-running-options';

/** The groups of subscribers an offer is running for. */
@Component({
  selector: 'recurring-offers-running-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    SegmentRow,
    TextPipe,
  ],
  templateUrl: './offers-running-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((segments.hasValue() && !segments.value().items.length))`,
  },
})
export class OffersRunningWidget {
  private readonly widget = injectWidget<OffersRunningOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(RetentionStore);
  protected readonly options = readOffersRunningOptions(this.widget.options);
  protected readonly segments = this.store.segments(() => ({
    sort: 'name',
    filters: { status: 'active' },
    pageSize: this.options.count,
  }));
}
