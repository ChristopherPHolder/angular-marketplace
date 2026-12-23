import { Component, computed, inject, signal } from '@angular/core';
import { AmountPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { contributeToPage } from '@marketplace/core/page-state/util';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Switch } from '@marketplace/design-system/switch';
import { PRICE_PARTS } from '@marketplace/entities/listing/model';
import { TransportStore } from '@marketplace/services/transport/data-access';
import { PlaceSearch } from '@marketplace/services/transport/ui';
import {
  CarriagePlace,
  carriageService,
  guessLoad,
  kilometersOf,
  priceOfTransport,
  writePlace,
} from '@marketplace/services/transport/util';
import {
  TransportEstimateOptions,
  readTransportEstimateOptions,
} from '../transport-estimate-options';

/**
 * What it costs to bring the listing on this page to somebody's door, as soon as
 * they say where that is. Our server works it out again before anybody pays.
 */
@Component({
  selector: 'services-transport-estimate-widget',
  imports: [AmountPipe, MarketLink, PlaceSearch, Switch, TextPipe],
  template: `
    @if (load()) {
      @if (!label) {
        <h2>{{ options.title | text }}</h2>
      }
      <services-place-search
        label="To where?"
        [found]="found.value() ?? []"
        [loading]="found.isLoading()"
        (searched)="typed.set($event)"
        [(place)]="to"
      />
      @if (way(); as way) {
        <p aria-live="polite">
          <strong>{{ way.total | amount: 'money' }}</strong>
          {{ service.name | text }},
          {{ 'about {kilometers} km' | text: { kilometers: way.kilometers } }}
        </p>
        <ds-switch [(checked)]="isWanted">{{
          'Add it to the price' | text
        }}</ds-switch>
        <a coreMarketLink="services/transport" [marketLinkParams]="way.link">{{
          'Other days and prices' | text
        }}</a>
      }
    }
  `,
  styleUrl: './transport-estimate-widget.scss',
  host: { '[hidden]': '!load()' },
})
export class TransportEstimateWidget {
  private readonly store = inject(TransportStore);
  private readonly widget = injectWidget<TransportEstimateOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readTransportEstimateOptions(
    this.widget.options,
  );
  protected readonly service = carriageService(this.options.service);

  private readonly listing = this.store.listing(
    () => this.widget.context['listingId'],
  );
  private readonly item = computed(() =>
    this.listing.hasValue() ? this.listing.value() : undefined,
  );
  /** Nothing for what stays where it is. */
  protected readonly load = computed(() => {
    const item = this.item();
    return item && guessLoad(item.attributes);
  });

  protected readonly typed = signal('');
  protected readonly found = this.store.places(this.typed);
  protected readonly to = signal<CarriagePlace | undefined>(undefined);
  protected readonly isWanted = signal(false);
  protected readonly way = computed(() => {
    const [item, load, to] = [this.item(), this.load(), this.to()];
    if (!item || !load || !to) return undefined;
    const from = {
      label: item.location.city,
      coordinates: item.location.coordinates,
    };
    const price = priceOfTransport({
      ...load,
      from,
      to,
      hasStairs: false,
      service: this.service.id,
    });
    return (
      price && {
        total: price.total,
        kilometers: kilometersOf({ from, to }),
        link: {
          listing: item.id,
          to: writePlace(to),
          service: this.service.id,
        },
      }
    );
  });

  constructor() {
    contributeToPage(PRICE_PARTS, 'services/transport', () => {
      const [way, item] = [this.way(), this.item()];
      return this.isWanted() && way && item
        ? {
            label: 'Transport to you',
            amount: { amount: way.total, currency: item.price.currency },
            per: 'once',
          }
        : undefined;
    });
  }
}
