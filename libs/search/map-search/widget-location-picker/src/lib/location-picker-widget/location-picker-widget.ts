import { Component, computed, inject, signal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PlaceMap } from '@marketplace/core/maps/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { MapSearchStore } from '@marketplace/search/map-search/data-access';
import {
  LocationPickerOptions,
  readLocationPickerOptions,
} from '../location-picker-options';
import { LocationPickerPoint } from '../location-picker-point';
import { LocationPickerSkeleton } from '../location-picker-skeleton/location-picker-skeleton';

/** The places somebody uses most, to look from there. */
@Component({
  selector: 'search-location-picker-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    LocationPickerSkeleton,
    PlaceMap,
    TextPipe,
  ],
  templateUrl: './location-picker-widget.html',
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
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .beside {
      display: grid;
      gap: calc(var(--space) * 4);
    }
    @container (width >= 44rem) {
      .beside {
        grid-template-columns: 1fr 2fr;
      }
    }
    core-map {
      display: block;
      block-size: 22rem;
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
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((addresses.hasValue() && !addresses.value().items.length))`,
  },
})
export class LocationPickerWidget {
  private readonly widget = injectWidget<LocationPickerOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(MapSearchStore);
  protected readonly options = readLocationPickerOptions(this.widget.options);
  protected readonly addresses = this.store.addresses(() => ({
    pageSize: this.options.count,
  }));
  protected readonly places = computed((): readonly LocationPickerPoint[] =>
    (this.addresses.hasValue()
      ? (this.addresses.value()?.items ?? [])
      : []
    ).flatMap((one) => {
      const coordinates = one.coordinates;
      return coordinates
        ? [{ id: one.id, label: one.city, note: one.street, coordinates }]
        : [];
    }),
  );
  protected readonly selected = signal<string | undefined>(undefined);
}
