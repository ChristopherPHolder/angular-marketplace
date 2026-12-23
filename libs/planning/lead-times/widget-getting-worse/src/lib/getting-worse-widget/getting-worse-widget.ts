import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { MetricRow } from '@marketplace/entities/metric/ui';
import { LeadTimesStore } from '@marketplace/planning/lead-times/data-access';
import {
  GettingWorseOptions,
  readGettingWorseOptions,
} from '../getting-worse-options';

/** Lead time numbers, the highest first. */
@Component({
  selector: 'planning-getting-worse-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    MetricRow,
    TextPipe,
  ],
  templateUrl: './getting-worse-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((metrics.hasValue() && !metrics.value().items.length))`,
  },
})
export class GettingWorseWidget {
  private readonly widget = injectWidget<GettingWorseOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(LeadTimesStore);
  protected readonly options = readGettingWorseOptions(this.widget.options);
  protected readonly metrics = this.store.list(() => ({
    sort: '-value',
    pageSize: this.options.count,
  }));
}
