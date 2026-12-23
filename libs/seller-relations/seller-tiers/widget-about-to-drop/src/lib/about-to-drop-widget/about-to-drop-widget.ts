import { Component, computed, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { MetricRow } from '@marketplace/entities/metric/ui';
import { SellerTiersStore } from '@marketplace/seller-relations/seller-tiers/data-access';
import {
  AboutToDropOptions,
  readAboutToDropOptions,
} from '../about-to-drop-options';

/** Tier figures that fell since last time. */
@Component({
  selector: 'seller-relations-about-to-drop-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    MetricRow,
    TextPipe,
  ],
  templateUrl: './about-to-drop-widget.html',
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
export class AboutToDropWidget {
  private readonly widget = injectWidget<AboutToDropOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(SellerTiersStore);
  protected readonly options = readAboutToDropOptions(this.widget.options);
  protected readonly metrics = this.store.metrics(() => ({
    sort: 'label',
    pageSize: 60,
  }));
  protected readonly shown = computed(() => {
    const all = this.metrics.hasValue()
      ? (this.metrics.value()?.items ?? [])
      : [];
    const fitting = all.filter(({ value, before }) => value < (before ?? 0));
    return (fitting.length ? fitting : all).slice(0, this.options.count);
  });
}
