import { Component, inject } from '@angular/core';
import { ErrorMessage } from '@marketplace/core/errors/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { EmptyState } from '@marketplace/design-system/empty-state';
import { LoadingState } from '@marketplace/design-system/skeleton';
import { AppointmentsStore } from '@marketplace/stores/appointments/data-access';
import {
  NextAppointmentsOptions,
  readNextAppointmentsOptions,
} from '../next-appointments-options';
import { NextAppointmentsView } from '../next-appointments-view/next-appointments-view';

/** The next person who has an appointment. */
@Component({
  selector: 'stores-next-appointments-widget',
  imports: [
    EmptyState,
    ErrorMessage,
    LoadingState,
    NextAppointmentsView,
    TextPipe,
  ],
  template: `@if (bookings.hasValue()) {
      @if (!bookings.value().items.length) {
        <ds-empty-state
          [heading]="'Nobody has an appointment' | text"
          [level]="3"
        />
      } @else {
        @if (!label) {
          <h2>{{ options.title | text }}</h2>
        }
        <stores-next-appointments-view [one]="bookings.value().items[0]" />
      }
    } @else if (bookings.error()) {
      <core-error-message
        message="We couldn’t load the bookings"
        (retry)="bookings.reload()"
      />
    } @else {
      <ds-loading-state like="card" [label]="'Loading' | text" />
    }`,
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
    '[hidden]': `options.whenEmpty === 'hide' && ((bookings.hasValue() && !bookings.value().items.length))`,
  },
})
export class NextAppointmentsWidget {
  private readonly widget = injectWidget<NextAppointmentsOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(AppointmentsStore);
  protected readonly options = readNextAppointmentsOptions(this.widget.options);
  protected readonly bookings = this.store.list(() => ({
    sort: 'startsAt',
    filters: { kind: 'appointment' },
    pageSize: 1,
  }));
}
