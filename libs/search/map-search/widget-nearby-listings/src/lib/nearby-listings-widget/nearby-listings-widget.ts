import { Component, computed, inject, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PlaceMap } from '@marketplace/core/maps/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { MapSearchStore } from '@marketplace/search/map-search/data-access';
import {
  NearbyListingsOptions,
  readNearbyListingsOptions,
} from '../nearby-listings-options';
import { NearbyListingsPoint } from '../nearby-listings-point';

/** What is offered around, the most wanted first. */
@Component({
  selector: 'search-nearby-listings-widget',
  imports: [PlaceMap, TextPipe, WidgetFrame],
  templateUrl: './nearby-listings-widget.html',
  styles: `
    :host {
      display: block;
    }
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .beside {
      display: grid;
      gap: calc(var(--space) * 4);
    }
    core-map {
      display: block;
      block-size: 22rem;
    }
    @container (width < 44rem) {
      core-map {
        order: -1;
      }
    }
    @container (width >= 44rem) {
      .beside {
        grid-template-columns: 1fr 2fr;
      }
      /* As high as the map, however many there are. */
      ul {
        block-size: 28rem;
        overflow-y: auto;
        scrollbar-width: thin;
      }
      core-map {
        block-size: 28rem;
      }
    }
    button {
      display: grid;
      inline-size: 100%;
      min-block-size: 44px;
      padding: calc(var(--space) * 3);
      border: 0;
      border-block-end: 1px solid var(--color-border);
      background: none;
      color: inherit;
      font: inherit;
      text-align: start;
      cursor: pointer;
    }
    [aria-pressed='true'] {
      background: color-mix(in srgb, var(--color-primary) 12%, transparent);
    }
    span {
      color: var(--color-text-muted);
    }
  `,
})
export class NearbyListingsWidget {
  private readonly widget = injectWidget<NearbyListingsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(MapSearchStore);
  protected readonly options = readNearbyListingsOptions(this.widget.options);
  protected readonly listings = this.store.list(() => ({
    sort: '-favorites',
    filters: { status: 'live' },
    pageSize: this.options.count,
  }));
  protected readonly places = computed((): readonly NearbyListingsPoint[] =>
    (this.listings.hasValue()
      ? (this.listings.value()?.items ?? [])
      : []
    ).flatMap((one) => {
      const coordinates = one.location.coordinates;
      return coordinates
        ? [
            {
              id: one.id,
              label: one.title,
              note: one.location.city,
              coordinates,
            },
          ]
        : [];
    }),
  );
  protected readonly selected = signal<string | undefined>(undefined);
}
