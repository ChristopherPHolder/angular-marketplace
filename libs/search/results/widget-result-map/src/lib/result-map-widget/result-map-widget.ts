import { Component, computed, inject } from '@angular/core';
import { MarketStore } from '@marketplace/core/configuration/util';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MapPlace } from '@marketplace/core/maps/util';
import {
  injectSearch,
  provideSharedSearch,
} from '@marketplace/core/search/data-access';
import { ListPages } from '@marketplace/core/tables/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { Listing } from '@marketplace/entities/listing/model';
import { formatMoney } from '@marketplace/toolkit/money';
import { ResultMapFullScreen } from '../result-map-full-screen/result-map-full-screen';
import { ResultMapOptions, readResultMapOptions } from '../result-map-options';
import { ResultMapSplit } from '../result-map-split/result-map-split';

/** What a search found, where it is, with the price on every pin. */
@Component({
  selector: 'search-result-map-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    ListPages,
    LoadingState,
    ResultMapFullScreen,
    ResultMapSplit,
    TextPipe,
  ],
  providers: [provideSharedSearch()],
  templateUrl: './result-map-widget.html',
  styles: `
    :host {
      display: block;
      container-type: inline-size;
    }
    .found {
      margin: 0 0 calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((!search.error() && search.result() && !search.result()?.items?.length))`,
  },
})
export class ResultMapWidget {
  private readonly widget = injectWidget<ResultMapOptions>();
  private readonly market = inject(MarketStore);
  protected readonly design = this.widget.design ?? 'split';
  protected readonly options = readResultMapOptions(this.widget.options);
  protected readonly search = injectSearch<Listing>();
  /** Beside a list, the map shows what the list has loaded so far. */
  protected readonly listings = computed(() =>
    this.design === 'beside-a-list'
      ? this.search.shown().items
      : (this.search.result()?.items ?? []),
  );
  protected readonly places = computed((): readonly MapPlace[] => {
    const { language } = this.market.configuration();
    return this.listings().map(({ id, title, price, location }) => ({
      id,
      label: title,
      coordinates: location.coordinates,
      text: formatMoney(price, language),
    }));
  });
}
