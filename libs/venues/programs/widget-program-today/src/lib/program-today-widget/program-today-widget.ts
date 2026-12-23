import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { Arrangement, Each } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { VenueEventCard } from '@marketplace/entities/venue-event/ui';
import { ProgramsStore } from '@marketplace/venues/programs/data-access';
import {
  ProgramTodayOptions,
  readProgramTodayOptions,
} from '../program-today-options';

/** What is on next. */
@Component({
  selector: 'venues-program-today-widget',
  imports: [
    Arrangement,
    Each,
    EmptyState,
    ErrorMessage,
    LoadingState,
    TextPipe,
    VenueEventCard,
  ],
  templateUrl: './program-today-widget.html',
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
export class ProgramTodayWidget {
  private readonly widget = injectWidget<ProgramTodayOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ProgramsStore);
  protected readonly options = readProgramTodayOptions(this.widget.options);
  protected readonly venueEvents = this.store.list(() => ({
    sort: 'startsAt',
    pageSize: this.options.count,
  }));
}
