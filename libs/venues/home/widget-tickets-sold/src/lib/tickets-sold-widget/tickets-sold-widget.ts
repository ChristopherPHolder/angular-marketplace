import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { VenueEventCard } from '@marketplace/entities/venue-event/ui';
import { HomeStore } from '@marketplace/venues/home/data-access';
import {
  TicketsSoldOptions,
  readTicketsSoldOptions,
} from '../tickets-sold-options';

/** The events on sale and how they sell. */
@Component({
  selector: 'venues-tickets-sold-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
    VenueEventCard,
  ],
  templateUrl: './tickets-sold-widget.html',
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
  `,
  host: {
    '[hidden]': `options.whenEmpty === 'hide' && ((venueEvents.hasValue() && !venueEvents.value().items.length))`,
  },
})
export class TicketsSoldWidget {
  private readonly widget = injectWidget<TicketsSoldOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(HomeStore);
  protected readonly options = readTicketsSoldOptions(this.widget.options);
  protected readonly venueEvents = this.store.list(() => ({
    filters: { status: 'on-sale' },
    pageSize: this.options.count,
  }));
}
