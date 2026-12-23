import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { MetricRow } from '@marketplace/entities/metric/ui';
import { EnergyStore } from '@marketplace/facilities/energy/data-access';
import {
  UnusualUseOptions,
  readUnusualUseOptions,
} from '../unusual-use-options';

/** The highest readings first. */
@Component({
  selector: 'facilities-unusual-use-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    MetricRow,
    TextPipe,
  ],
  templateUrl: './unusual-use-widget.html',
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
export class UnusualUseWidget {
  private readonly widget = injectWidget<UnusualUseOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(EnergyStore);
  protected readonly options = readUnusualUseOptions(this.widget.options);
  protected readonly metrics = this.store.list(() => ({
    sort: '-value',
    pageSize: this.options.count,
  }));
}
