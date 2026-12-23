import { Component, computed, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { PlaceMap } from '@marketplace/core/maps/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import {
  PickupPointsOptions,
  readPickupPointsOptions,
} from '../pickup-points-options';
import { PickupPointsPoint } from '../pickup-points-point';

/** Where parcels can wait for people who aren’t at home. */
@Component({
  selector: 'orders-pickup-points-widget',
  imports: [PlaceMap, TextPipe],
  templateUrl: './pickup-points-widget.html',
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
})
export class PickupPointsWidget {
  private readonly widget = injectWidget<PickupPointsOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readPickupPointsOptions(this.widget.options);

  protected readonly places = computed((): readonly PickupPointsPoint[] =>
    this.options.spots.map(({ name, latitude, longitude, text }) => ({
      id: name,
      label: name,
      note: text,
      coordinates: { latitude, longitude },
    })),
  );
  protected readonly selected = signal<string | undefined>(undefined);
}
