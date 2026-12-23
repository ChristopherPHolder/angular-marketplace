import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { MetricCard } from '@marketplace/entities/metric/ui';
import { AccountRiskStore } from '@marketplace/trust-safety/account-risk/data-access';
import {
  RiskSpikesOptions,
  readRiskSpikesOptions,
} from '../risk-spikes-options';

/** Figures on risk that moved sharply. */
@Component({
  selector: 'trust-safety-risk-spikes-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    MetricCard,
    TextPipe,
  ],
  templateUrl: './risk-spikes-widget.html',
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
export class RiskSpikesWidget {
  private readonly widget = injectWidget<RiskSpikesOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AccountRiskStore);
  protected readonly options = readRiskSpikesOptions(this.widget.options);
  protected readonly metrics = this.store.metrics(() => ({
    pageSize: this.options.count,
  }));
}
