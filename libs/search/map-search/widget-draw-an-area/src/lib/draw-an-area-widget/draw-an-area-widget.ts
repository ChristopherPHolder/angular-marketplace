import { Component, computed, inject, signal } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PlaceMap } from '@marketplace/core/maps/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { MapSearchStore } from '@marketplace/search/map-search/data-access';
import {
  DrawAnAreaOptions,
  readDrawAnAreaOptions,
} from '../draw-an-area-options';
import { DrawAnAreaPoint } from '../draw-an-area-point';
import { DrawAnAreaSkeleton } from '../draw-an-area-skeleton/draw-an-area-skeleton';

/**
 * What there is on a map, with the way to one where people draw their own
 * area.
 */
@Component({
  selector: 'search-draw-an-area-widget',
  imports: [DrawAnAreaSkeleton, EmptyState, ErrorMessage, PlaceMap, TextPipe],
  templateUrl: './draw-an-area-widget.html',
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
    '[hidden]': `options.whenEmpty === 'hide' && ((listings.hasValue() && !listings.value().items.length))`,
  },
})
export class DrawAnAreaWidget {
  private readonly widget = injectWidget<DrawAnAreaOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(MapSearchStore);
  protected readonly options = readDrawAnAreaOptions(this.widget.options);
  protected readonly listings = this.store.list(() => ({
    sort: '-publishedAt',
    filters: { status: 'live' },
    pageSize: this.options.count,
  }));
  protected readonly places = computed((): readonly DrawAnAreaPoint[] =>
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
