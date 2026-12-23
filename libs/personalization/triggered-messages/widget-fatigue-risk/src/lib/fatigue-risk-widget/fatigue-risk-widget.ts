import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { SegmentRow } from '@marketplace/entities/segment/ui';
import { TriggeredMessagesStore } from '@marketplace/personalization/triggered-messages/data-access';
import {
  FatigueRiskOptions,
  readFatigueRiskOptions,
} from '../fatigue-risk-options';

/** Large audiences that may get too much. */
@Component({
  selector: 'personalization-fatigue-risk-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    SegmentRow,
    TextPipe,
  ],
  templateUrl: './fatigue-risk-widget.html',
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
export class FatigueRiskWidget {
  private readonly widget = injectWidget<FatigueRiskOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TriggeredMessagesStore);
  protected readonly options = readFatigueRiskOptions(this.widget.options);
  protected readonly segments = this.store.segments(() => ({
    sort: '-size',
    filters: { status: 'active' },
    pageSize: this.options.count,
  }));
}
