import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectListAddress } from '@marketplace/core/navigation/data-access';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import { ListEmpty, ListPages, ListToolbar } from '@marketplace/core/tables/ui';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { MetricLoader } from '@marketplace/entities/metric/data-access';
import { MetricWays, MetricRow } from '@marketplace/entities/metric/ui';

/** Every record of this kind: numbers. */
@Component({
  selector: 'records-metrics-page',
  imports: [
    ErrorMessage,
    ListEmpty,
    ListPages,
    ListToolbar,
    LoadingState,
    MarketLink,
    MetricRow,
    MetricWays,
    PageHeading,
    PageLayout,
    Slot,
    TextPipe,
  ],
  templateUrl: './metrics-page.html',
  styleUrl: './metrics-page.scss',
})
export class MetricsPage {
  protected readonly address = injectListAddress({
    sort: 'label',
    filters: [],
  });
  protected readonly list = inject(MetricLoader).list(this.address.request);
  protected readonly orders = [{ value: 'label', label: 'Usual order' }];

  constructor() {
    describePage(() => ({
      title: 'Numbers',
      description: 'Every record of this kind: numbers.',
      isPrivate: true,
    }));
  }
}
