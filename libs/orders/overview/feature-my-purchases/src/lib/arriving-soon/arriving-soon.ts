import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Link } from '@marketplace/design-system/link';
import { Shipment } from '@marketplace/entities/shipment/model';
import { arrivingByDay } from '@marketplace/orders/overview/util';

/** The next days at the door: which day brings what. */
@Component({
  selector: 'orders-arriving-soon',
  imports: [DatePipe, Link, MarketLink, TextPipe],
  template: `<h2>{{ 'Coming to you' | text }}</h2>
    <ol>
      @for (one of days(); track one.day) {
        <li>
          <h3>
            {{
              one.day ? (one.day | date: 'full') : ('Day not known yet' | text)
            }}
          </h3>
          <ul>
            @for (parcel of one.parcels; track parcel.id) {
              <li>
                <a dsLink [coreMarketLink]="'orders/delivery/' + parcel.id">{{
                  parcel.orderName
                }}</a>
                <small>{{
                  'With {carrier}' | text: { carrier: parcel.carrier }
                }}</small>
              </li>
            }
          </ul>
        </li>
      }
    </ol>`,
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 4);
      font: 600 1.375rem / 1.3 var(--font-heading);
    }
    h3 {
      margin: 0 0 calc(var(--space) * 1);
      font: 600 1rem / 1.4 var(--font-heading);
    }
    ol,
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    ol > li {
      position: relative;
      padding: 0 0 calc(var(--space) * 5) calc(var(--space) * 5);
      border-inline-start: 2px solid var(--color-border);
    }
    ol > li::before {
      content: '';
      position: absolute;
      inset-block-start: 0.35rem;
      inset-inline-start: -0.4rem;
      inline-size: 0.7rem;
      aspect-ratio: 1;
      border-radius: 50%;
      background: var(--color-primary);
    }
    ul li {
      padding-block: calc(var(--space) * 1);
    }
    small {
      display: block;
      color: var(--color-text-muted);
    }
  `,
})
export class ArrivingSoon {
  readonly parcels = input.required<readonly Shipment[]>();

  protected readonly days = computed(() => arrivingByDay(this.parcels()));
}
