import { Component, computed, inject } from '@angular/core';
import { KindCard, KindRow } from '@marketplace/core/kinds/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Link } from '@marketplace/design-system/link';
import { TrendsStore } from '@marketplace/discovery/trends/data-access';
import { CATEGORY_KIND } from '@marketplace/entities/category/model';
import { CATEGORY_VIEWS } from '@marketplace/entities/category/ui';
import {
  TrendingNowOptions,
  readTrendingNowOptions,
} from '../trending-now-options';

/** Where the most is happening. */
@Component({
  selector: 'discovery-trending-now-widget',
  imports: [
    Arrangement,
    Each,
    KindCard,
    KindRow,
    Link,
    MarketLink,
    TextPipe,
    WidgetFrame,
  ],
  templateUrl: './trending-now-widget.html',
  styles: `
    :host {
      display: block;
    }
    a[dsLink] {
      display: inline-block;
      margin-block-start: calc(var(--space) * 4);
    }
  `,
})
export class TrendingNowWidget {
  protected readonly categoryViews = CATEGORY_VIEWS;
  protected readonly categoryKind = CATEGORY_KIND;
  private readonly widget = injectWidget<TrendingNowOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(TrendsStore);
  protected readonly design = this.widget.design ?? 'rows';
  protected readonly options = readTrendingNowOptions(this.widget.options);
  protected readonly categories = this.store.list(() => ({
    sort: '-listings',
    filters: { status: 'visible' },
    pageSize: 60,
  }));
  protected readonly shown = computed(() => {
    const all = this.categories.hasValue()
      ? (this.categories.value()?.items ?? [])
      : [];
    const fitting = all.filter(({ listings }) => listings > 0);
    return (fitting.length ? fitting : all).slice(0, this.options.count);
  });
}
