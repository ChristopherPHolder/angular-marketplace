import { Component, computed, inject } from '@angular/core';
import {
  NumberPipe,
  TextPipe,
  TimePipe,
} from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { List, ListItem } from '@marketplace/design-system/list';
import { placesLeft } from '@marketplace/entities/venue-event/model';
import { EventsStore } from '@marketplace/venues/events/data-access';
import {
  PlacesLeftOptions,
  readPlacesLeftOptions,
} from '../places-left-options';

/** What is on sale next, and how many places are left. Nothing, when nothing is on sale. */
@Component({
  selector: 'venues-places-left-widget',
  imports: [List, ListItem, MarketLink, NumberPipe, TextPipe, TimePipe],
  template: `
    @if (events().length) {
      @if (!label) {
        <h2>{{ options.title | text }}</h2>
      }
      <ds-list>
        @for (one of events(); track one.event.id) {
          <ds-list-item>
            <a
              [coreMarketLink]="
                'venues/price-plans/price-plan-editor/' + one.event.id
              "
              >{{ one.event.title }}</a
            >
            <small>{{ one.event.startsAt | time: 'with-day' }}</small>
            <strong [class.few]="one.isFew">{{
              one.left
                ? ('{count} left' | text: { count: (one.left | number) })
                : ('Nothing left' | text)
            }}</strong>
          </ds-list-item>
        }
      </ds-list>
    }
  `,
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 3);
    }

    a,
    small {
      display: block;
    }

    small {
      color: var(--color-text-muted);
    }

    .few {
      color: var(--color-warning);
    }
  `,
})
export class PlacesLeftWidget {
  private readonly widget = injectWidget<PlacesLeftOptions>();
  protected readonly label = this.widget.label;
  protected readonly options = readPlacesLeftOptions(this.widget.options);
  private readonly list = inject(EventsStore).list(() => ({
    filters: { status: 'on-sale' },
    sort: 'startsAt',
    pageSize: this.options.count,
  }));
  protected readonly events = computed(() =>
    // Without them the page is still fine, so a failure shows nothing.
    (this.list.hasValue() ? this.list.value().items : []).map((event) => {
      const left = placesLeft(event);
      return { event, left, isFew: left < event.capacity / 10 };
    }),
  );
}
